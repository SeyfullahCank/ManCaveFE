import { Table, Tooltip } from '@mantine/core';
import React, { Key } from 'react';

type Column<T> = {
  displayName?: string;
  isHidden?: boolean;
  field: keyof T;
};

interface GenericGridProps<T> {
  records: T[];
  columns: Column<T>[];
  key: keyof T;
  onRowClick: (t: T) => void;
  useTooltip?: boolean;
  tooltipMessage?: string;
}

function GenericGrid<T>({
  records,
  columns,
  key,
  onRowClick,
  useTooltip,
  tooltipMessage,
}: GenericGridProps<T>) {
  const showedColumns = columns.filter(x => x.isHidden !== true);

  return (
    <>
      <Table withColumnBorders>
        <Table.Thead>
          <Table.Tr>
            {showedColumns.map(x => (
              <React.Fragment key={x.field as Key}>
                {x.isHidden === undefined || x.isHidden === true ? (
                  <Table.Th key={x.field as string}>{x.displayName}</Table.Th>
                ) : null}
              </React.Fragment>
            ))}
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>
          {records.map(x => (
            <Tooltip disabled={!useTooltip} label={tooltipMessage} withArrow position="right">
              <Table.Tr
                key={x[key] as Key}
                onClick={() => onRowClick(x)}
                style={{ cursor: 'pointer' }}>
                {Object.keys(x as Object).map(k => {
                  const column = columns.find(c => c.field === k);

                  if (!column) return null;

                  if (column?.isHidden) {
                    return null;
                  }
                  return (
                    <>
                      <Table.Td>{x[column.field] as React.ReactNode}</Table.Td>
                    </>
                  );
                })}
              </Table.Tr>
            </Tooltip>
          ))}
        </Table.Tbody>
      </Table>
    </>
  );
}

export type { Column };

export { GenericGrid };
