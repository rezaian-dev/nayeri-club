"use client";

import * as React from "react";
import { App, Button, Card, Descriptions, Drawer, Select, Space, Steps, Table, Tag, Segmented } from "antd";
import { EyeOutlined } from "@ant-design/icons";
import type { TableColumnsType } from "antd";

import { fmtMillion, fmtToman, orderTone } from "@/components/admin/format";
import { PageHeader } from "@/components/admin/views/page-header";
import { orders, statusLabels, type AdminOrder, type OrderStatus } from "@/lib/data/admin";

const pipeline: OrderStatus[] = ["pending", "paid", "shipped", "delivered"];
const statusOptions = (Object.keys(statusLabels) as OrderStatus[]).map((k) => ({ value: k, label: statusLabels[k] }));

function OrderDetail({ order }: { order: AdminOrder }) {
  const { message } = App.useApp();
  const [status, setStatus] = React.useState<OrderStatus>(order.status);
  const step = status === "canceled" ? -1 : pipeline.indexOf(status);

  return (
    <div className="flex flex-col gap-6">
      {status === "canceled" ? (
        <Tag color="error" className="!m-0 w-fit !px-3 !py-1 text-[13px]">این سفارش لغو شده است</Tag>
      ) : (
        <Steps
          size="small"
          current={step}
          items={pipeline.map((s) => ({ title: statusLabels[s] }))}
          responsive
        />
      )}

      <Descriptions column={1} size="small" bordered styles={{ label: { width: 130 } }}>
        <Descriptions.Item label="شماره سفارش"><span className="font-latin tnum">{order.id}</span></Descriptions.Item>
        <Descriptions.Item label="مشتری">{order.customer}</Descriptions.Item>
        <Descriptions.Item label="شهر">{order.city}</Descriptions.Item>
        <Descriptions.Item label="کانال">{order.channel}</Descriptions.Item>
        <Descriptions.Item label="تعداد اقلام">{order.items} قطعه</Descriptions.Item>
        <Descriptions.Item label="مبلغ کل"><span className="tnum font-semibold">{fmtToman(order.total)}</span></Descriptions.Item>
        <Descriptions.Item label="تاریخ"><span className="tnum">{order.date}</span></Descriptions.Item>
      </Descriptions>

      <div className="flex flex-col gap-2">
        <span className="text-[13px] font-medium">تغییر وضعیت</span>
        <Space.Compact block>
          <Select className="flex-1" value={status} options={statusOptions} onChange={setStatus} />
          <Button type="primary" onClick={() => message.success(`وضعیت ${order.id} به «${statusLabels[status]}» تغییر کرد`)}>
            ثبت
          </Button>
        </Space.Compact>
      </div>
    </div>
  );
}

export function OrdersView() {
  const [filter, setFilter] = React.useState<OrderStatus | "all">("all");
  const [selected, setSelected] = React.useState<AdminOrder | null>(null);

  const rows = filter === "all" ? orders : orders.filter((o) => o.status === filter);
  const counts = (Object.keys(statusLabels) as OrderStatus[]).reduce<Record<string, number>>((acc, k) => {
    acc[k] = orders.filter((o) => o.status === k).length;
    return acc;
  }, {});

  const columns: TableColumnsType<AdminOrder> = [
    { title: "شماره", dataIndex: "id", key: "id", fixed: "start", width: 110, render: (v: string) => <span className="font-latin tnum font-medium">{v}</span> },
    {
      title: "مشتری",
      dataIndex: "customer",
      key: "customer",
      render: (v: string, row) => (
        <div className="leading-tight">
          <div className="font-medium">{v}</div>
          <div className="text-[12px] text-muted-foreground">{row.city}</div>
        </div>
      ),
    },
    { title: "کانال", dataIndex: "channel", key: "channel", responsive: ["lg"] },
    { title: "اقلام", dataIndex: "items", key: "items", responsive: ["md"], align: "center" },
    { title: "مبلغ", dataIndex: "total", key: "total", align: "end", sorter: (a, b) => a.total - b.total, render: (v: number) => <span className="tnum font-medium">{fmtMillion(v)}</span> },
    { title: "وضعیت", dataIndex: "status", key: "status", render: (v: OrderStatus) => <Tag color={orderTone[v]} variant="filled" className="!m-0">{statusLabels[v]}</Tag> },
    { title: "تاریخ", dataIndex: "date", key: "date", responsive: ["md"], render: (v: string) => <span className="tnum text-muted-foreground">{v}</span> },
    {
      title: "",
      key: "actions",
      fixed: "end",
      width: 56,
      render: (_, row) => <Button type="text" aria-label={`جزئیات ${row.id}`} icon={<EyeOutlined />} onClick={() => setSelected(row)} />,
    },
  ];

  const filterOptions = [
    { value: "all", label: `همه (${orders.length})` },
    ...(Object.keys(statusLabels) as OrderStatus[]).map((k) => ({ value: k, label: `${statusLabels[k]} (${counts[k]})` })),
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="سفارش‌ها" description="پیگیری پرداخت، ارسال و تحویل هر سفارش از کانال‌های مختلف." />

      <Card styles={{ body: { padding: 0 } }}>
        <div className="border-b border-border p-4">
          <div className="sm:hidden">
            <Select
              aria-label="فیلتر وضعیت سفارش"
              value={filter}
              onChange={(v) => setFilter(v as typeof filter)}
              className="w-full"
              options={filterOptions}
            />
          </div>
          <div className="hidden sm:block">
            <Segmented
              value={filter}
              onChange={(v) => setFilter(v as typeof filter)}
              className="max-w-full"
              options={filterOptions}
            />
          </div>
        </div>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={rows}
          scroll={{ x: 720 }}
          pagination={{ pageSize: 8, hideOnSinglePage: true, showSizeChanger: false }}
        />
      </Card>

      <Drawer open={selected !== null} onClose={() => setSelected(null)} title={selected ? `سفارش ${selected.id}` : ""} placement="left" size={480} destroyOnHidden>
        {selected && <OrderDetail key={selected.id} order={selected} />}
      </Drawer>
    </div>
  );
}
