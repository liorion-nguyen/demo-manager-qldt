"use client";

import type { TableColumnsType, TableProps } from "antd";
import { Skeleton, Table } from "antd";
import type { ReactNode } from "react";

export type TableColumn<T> = TableColumnsType<T>[number];

type BaseTableProps<T> = {
  columns: TableColumnsType<T>;
  dataSource: TableProps<T>["dataSource"];
  loading?: boolean;
  headerTitle?: string;
  extra?: ReactNode;
  pagination?: TableProps<T>["pagination"];
  rowKey?: TableProps<T>["rowKey"];
  tableClassName?: string;
  tableSize?: TableProps<T>["size"];
  scroll?: TableProps<T>["scroll"];
};

const BaseTable = <T extends object>({
  columns,
  dataSource,
  loading = false,
  headerTitle,
  extra,
  pagination,
  rowKey,
  tableClassName,
  tableSize = "middle",
  scroll,
}: BaseTableProps<T>) => {
  return (
    <div className="flex flex-col gap-4">
      {headerTitle || extra ? (
        <div className="flex items-center justify-between">
          <div>
            {headerTitle ? (
              <h2 className="text-lg font-semibold text-slate-900">
                {headerTitle}
              </h2>
            ) : null}
          </div>
          <div className="flex items-center gap-3">{extra}</div>
        </div>
      ) : null}

      <div className="rounded-2xl border border-slate-200">
        {loading ? (
          <Skeleton active />
        ) : (
          <div className="flex flex-col">
            <Table<T>
              columns={columns}
              dataSource={dataSource}
              pagination={pagination}
              rowKey={rowKey ?? "id"}
              scroll={scroll ?? { x: "max-content", y: 520 }}
              bordered={false}
              className={`custom-table ${tableClassName ?? ""}`}
              size={tableSize}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default BaseTable;

