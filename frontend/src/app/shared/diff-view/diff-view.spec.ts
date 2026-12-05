import { TestBed } from '@angular/core/testing';
import { DiffViewComponent } from './diff-view';

describe('DiffViewComponent', () => {
  it('uses three columns and highlights only changed values that are present', () => {
    const fixture = TestBed.createComponent(DiffViewComponent);
    fixture.componentRef.setInput('entries', [
      { key: 'empty', label: 'Leer', before: '', after: 'Wert' },
      { key: 'new', label: 'Neu', before: null, after: '<script>bad</script>' },
      { key: 'removed', label: 'Entfernt', before: 'alt', after: null },
      { key: 'same', label: 'Gleich', before: 'A', after: 'B', changed: false },
      { key: 'unchanged', label: 'Unverändert', before: 'A', after: 'A' },
      { key: 'forced', label: 'Markiert', before: 'A', after: 'A', changed: true },
    ]);
    fixture.detectChanges();
    const rows = [...fixture.nativeElement.querySelectorAll('tbody tr')] as HTMLTableRowElement[];
    expect(rows.every((row) => row.cells.length === 3)).toBe(true);
    expect(rows.map((row) => row.cells[2].classList.contains('font-bold'))).toEqual([
      true,
      true,
      false,
      false,
      false,
      true,
    ]);
    expect(rows[0].cells[1].textContent).toBe('');
    expect(rows[2].cells[2].textContent?.trim()).toBe('—');
    expect(fixture.nativeElement.querySelector('script')).toBeNull();
  });
});
