import { memo, useCallback, useLayoutEffect, useRef } from "react";

import { useVirtualizer } from "@tanstack/react-virtual";

import type { DentalCase } from "../../types/dental-case";
import CaseRow from "./CaseRow";

const ROW_HEIGHT = 56;
const HEADER_HEIGHT = 44;
const OVERSCAN = 8;

interface VirtualizedCaseTableProps {
  items: readonly DentalCase[];
  search: string;
}

/** Отображает виртуализированную таблицу клинических случаев. */
const VirtualizedCaseTable = memo(function VirtualizedCaseTable({
  items,
  search,
}: VirtualizedCaseTableProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const getScrollElement = useCallback(() => scrollRef.current, []);

  const getItemKey = useCallback(
    (index: number) => items[index]?.id ?? index,
    [items],
  );

  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement,
    getItemKey,
    estimateSize: () => ROW_HEIGHT,
    overscan: OVERSCAN,
    paddingStart: HEADER_HEIGHT,
  });

  const virtualRows = rowVirtualizer.getVirtualItems();

  const firstRow = virtualRows[0];
  const lastRow = virtualRows[virtualRows.length - 1];

  const paddingTop = Math.max(
    0,
    (firstRow?.start ?? HEADER_HEIGHT) - HEADER_HEIGHT,
  );

  const paddingBottom = Math.max(
    0,
    rowVirtualizer.getTotalSize() - (lastRow?.end ?? HEADER_HEIGHT),
  );

  useLayoutEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [items]);

  return (
    <div className="case-table-scroll" ref={scrollRef}>
      <table
        className="case-table virtualized-table"
        aria-rowcount={items.length + 1}
      >
        <colgroup>
          <col style={{ width: "11%" }} />
          <col style={{ width: "11%" }} />
          <col style={{ width: "10%" }} />
          <col style={{ width: "18%" }} />
          <col style={{ width: "22%" }} />
          <col style={{ width: "5%" }} />
          <col style={{ width: "7%" }} />
          <col style={{ width: "9%" }} />
          <col style={{ width: "7%" }} />
        </colgroup>

        <thead>
          <tr aria-rowindex={1}>
            <th>Случай</th>
            <th>Пациент</th>
            <th>Дата</th>
            <th>Диагноз</th>
            <th>Жалоба</th>
            <th>Фото</th>
            <th>Рентген</th>
            <th>Выборка</th>
            <th>Полнота</th>
          </tr>
        </thead>

        <tbody>
          {paddingTop > 0 && (
            <tr className="virtual-spacer" aria-hidden="true">
              <td colSpan={9} style={{ height: paddingTop }} />
            </tr>
          )}

          {virtualRows.map((virtualRow) => {
            const item = items[virtualRow.index];

            if (!item) return null;

            return (
              <CaseRow
                key={item.id}
                item={item}
                search={search}
                index={virtualRow.index}
              />
            );
          })}

          {paddingBottom > 0 && items.length > 0 && (
            <tr className="virtual-spacer" aria-hidden="true">
              <td colSpan={9} style={{ height: paddingBottom }} />
            </tr>
          )}

          {items.length === 0 && (
            <tr>
              <td colSpan={9} className="empty-table">
                Записи не найдены
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
});

export default VirtualizedCaseTable;
