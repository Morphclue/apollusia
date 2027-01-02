import {provideHttpClient} from '@angular/common/http';
import {provideHttpClientTesting} from '@angular/common/http/testing';
import {TestBed} from '@angular/core/testing';
import {provideRouter} from '@angular/router';
import {isSameDay} from 'date-fns';
import {describe, expect, it, vi} from 'vitest';

import {ChooseDateComponent} from './choose-date.component';

describe(ChooseDateComponent.name, () => {
  it('reserves full-day space and creates full-day events on day column click', () => {
    TestBed.configureTestingModule({
      imports: [ChooseDateComponent],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });

    const fixture = TestBed.createComponent(ChooseDateComponent);
    const component = fixture.componentInstance;
    vi.spyOn(component, 'scrollToCurrentTime').mockImplementation(() => {});
    component.viewDate = new Date(2026, 4, 13, 12, 0, 0);
    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    const columns = host.querySelectorAll<HTMLElement>('.cal-all-day-events > .cal-day-columns > .cal-day-column');
    expect(columns.length).toBe(7);

    columns[2].click();
    fixture.detectChanges();

    const events = component.getEvents();
    expect(events).toHaveLength(1);
    expect(events[0].allDay).toBe(true);
    expect(isSameDay(events[0].start, new Date(2026, 4, 13))).toBe(true);

    host.querySelector<HTMLElement>('.cal-all-day-events .bi-x-lg')!.click();
    fixture.detectChanges();

    expect(component.getEvents()).toHaveLength(0);
    expect(host.querySelector('.cal-all-day-events')).not.toBeNull();
  });
});
