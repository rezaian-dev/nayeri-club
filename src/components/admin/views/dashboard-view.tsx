"use client";

import * as React from "react";
import Link from "next/link";
import { Button, Card, Col, Listy, Progress, Row, Segmented, Statistic, Table, Tag, Timeline, Typography } from "antd";
import {
  ArrowDownOutlined,
  ArrowUpOutlined,
  AreaChartOutlined,
  DollarOutlined,
  ExclamationCircleOutlined,
  MessageOutlined,
  ReadOutlined,
  ShopOutlined,
  ShoppingCartOutlined,
} from "@ant-design/icons";

import { AreaChart, Spark } from "@/components/admin/chart";
import { fmtMillion, fmtNumber, orderTone } from "@/components/admin/format";
import { PageHeader } from "@/components/admin/views/page-header";
import {
  activity,
  categoryMix,
  inventoryAlerts,
  kpis,
  monthLabels,
  orders,
  revenueSeries,
  statusLabels,
  trafficSeries,
  type AdminOrder,
} from "@/lib/data/admin";

const kpiIcon = {
  revenue: <DollarOutlined />,
  orders: <ShoppingCartOutlined />,
  aov: <ShopOutlined />,
  conversion: <AreaChartOutlined />,
} as const;

const activityIcon = {
  order: <ShoppingCartOutlined className="text-emerald-500" />,
  message: <MessageOutlined className="text-iris" />,
  stock: <ExclamationCircleOutlined className="text-amber-500" />,
  product: <ReadOutlined className="text-aqua" />,
} as const;

const orderColumns = [
  { title: "شماره", dataIndex: "id", key: "id", render: (v: string) => <span className="font-latin tnum">{v}</span> },
  { title: "مشتری", dataIndex: "customer", key: "customer", render: (v: string, row: AdminOrder) => (
    <div className="leading-tight">
      <div className="font-medium">{v}</div>
      <div className="text-[12px] text-muted-foreground">{row.city}</div>
    </div>
  ) },
  { title: "مبلغ", dataIndex: "total", key: "total", align: "end" as const, render: (v: number) => <span className="tnum font-medium">{fmtMillion(v)}</span> },
  { title: "وضعیت", dataIndex: "status", key: "status", render: (v: AdminOrder["status"]) => <Tag color={orderTone[v]} variant="filled" className="!m-0">{statusLabels[v]}</Tag> },
  { title: "تاریخ", dataIndex: "date", key: "date", responsive: ["md" as const], render: (v: string) => <span className="tnum text-muted-foreground">{v}</span> },
];

export function DashboardView() {
  const [range, setRange] = React.useState<"ماه" | "فصل" | "سال">("سال");
  const revenueLabels = monthLabels;
  const trafficLabels = monthLabels.slice(0, trafficSeries.length);

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="نمای کلی"
        description="خلاصه‌ی فروش، ترافیک و وضعیت انبار گالری در یک نگاه."
        actions={<Segmented value={range} onChange={(v) => setRange(v as typeof range)} options={["ماه", "فصل", "سال"]} />}
      />

      {/* KPI row */}
      <Row gutter={[16, 16]}>
        {kpis.map((kpi) => {
          const up = kpi.delta >= 0;
          return (
            <Col key={kpi.key} xs={24} sm={12} xl={6}>
              <Card className="h-full" styles={{ body: { padding: 18 } }}>
                <div className="flex items-start justify-between gap-3">
                  <Statistic
                    title={<span className="text-[12px] text-muted-foreground">{kpi.label}</span>}
                    value={kpi.value}
                    precision={kpi.key === "conversion" || kpi.key === "aov" ? 1 : 0}
                    formatter={(v) => fmtNumber(Number(v), kpi.key === "conversion" || kpi.key === "aov" ? 1 : 0)}
                    suffix={<span className="ms-1 text-[11px] font-normal text-muted-foreground">{kpi.unit}</span>}
                    styles={{ content: { fontSize: 24, fontWeight: 600 } }}
                  />
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-[linear-gradient(140deg,rgba(139,125,255,0.22),rgba(79,227,240,0.12))] text-[16px] text-iris">
                    {kpiIcon[kpi.key as keyof typeof kpiIcon]}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between gap-3">
                  <Tag color={up ? "success" : "error"} variant="filled" className="!m-0 tnum">
                    {up ? <ArrowUpOutlined /> : <ArrowDownOutlined />} {fmtNumber(Math.abs(kpi.delta), 1)}٪
                  </Tag>
                  <span className="truncate text-[11px] text-muted-foreground">{kpi.hint}</span>
                </div>
                <div className="mt-3">
                  <Spark values={kpi.spark} color={up ? "var(--aqua)" : "var(--orchid)"} />
                </div>
              </Card>
            </Col>
          );
        })}
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card
            title="روند فروش"
            extra={<Typography.Text type="secondary" className="text-[12px]">میلیون تومان · {range}</Typography.Text>}
            className="h-full"
          >
            <AreaChart values={revenueSeries} labels={revenueLabels} format={(v) => `${fmtNumber(v)} م`} />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card title="ترکیب کالکشن" className="h-full">
            <div className="flex flex-col gap-4">
              {categoryMix.map((item) => (
                <div key={item.label}>
                  <div className="mb-1.5 flex items-center justify-between text-[13px]">
                    <span className="flex items-center gap-2">
                      <span className="size-2 rounded-full" style={{ background: item.color }} />
                      {item.label}
                    </span>
                    <span className="tnum font-medium">{fmtNumber(item.value)}٪</span>
                  </div>
                  <Progress percent={item.value} showInfo={false} strokeColor={item.color} railColor="rgba(127,127,150,0.15)" size={["100%", 8]} />
                </div>
              ))}
            </div>
            <Typography.Paragraph className="!mb-0 !mt-6 text-[12px] text-muted-foreground">
              بیشترین سهم فروش مربوط به کالکشن کلاسیک است؛ اسکلتون در رتبه‌ی دوم قرار دارد.
            </Typography.Paragraph>
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card
            title="ترافیک سایت"
            extra={<Typography.Text type="secondary" className="text-[12px]">هزار بازدید</Typography.Text>}
            className="h-full"
          >
            <AreaChart values={trafficSeries} labels={trafficLabels} color="var(--aqua)" height={180} format={(v) => `${fmtNumber(v)} هزار`} />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card title="هشدار انبار" extra={<Link href="/admin/products" className="text-[12px]">مدیریت</Link>} className="h-full">
            {inventoryAlerts.length === 0 ? (
              <p className="py-6 text-center text-[13px] text-muted-foreground">موجودی همه‌ی قطعات کافی است</p>
            ) : (
              <Listy
                items={inventoryAlerts}
                rowKey="ref"
                virtual={false}
                itemRender={(row) => (
                  <div className="flex w-full items-center justify-between gap-3 border-b border-border py-2.5 last:border-0">
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-medium">{row.name}</div>
                      <div className="font-latin text-[11px] text-muted-foreground">{row.ref}</div>
                    </div>
                    <Tag color={row.severity === "critical" ? "error" : "warning"} variant="filled" className="!m-0 shrink-0">
                      {row.stock === 0 ? "ناموجود" : `${fmtNumber(row.stock)} عدد`}
                    </Tag>
                  </div>
                )}
              />
            )}
          </Card>
        </Col>
      </Row>

      <Row gutter={[16, 16]}>
        <Col xs={24} xl={16}>
          <Card
            title="آخرین سفارش‌ها"
            extra={<Link href="/admin/orders" className="text-[12px]">همه‌ی سفارش‌ها</Link>}
            className="h-full"
            styles={{ body: { paddingInline: 0 } }}
          >
            <Table
              rowKey="id"
              size="middle"
              pagination={false}
              columns={orderColumns}
              dataSource={orders.slice(0, 5)}
              scroll={{ x: 480 }}
            />
          </Card>
        </Col>
        <Col xs={24} xl={8}>
          <Card title="فعالیت اخیر" className="h-full">
            <Timeline
              items={activity.map((item) => ({
                icon: activityIcon[item.icon as keyof typeof activityIcon],
                content: (
                  <div className="pb-1">
                    <div className="text-[13px] font-medium leading-6">{item.title}</div>
                    <div className="text-[12px] text-muted-foreground">
                      {item.meta} · {item.time}
                    </div>
                  </div>
                ),
              }))}
            />
            <Button type="link" className="!px-0" href="/admin/messages">
              رفتن به پیام‌ها
            </Button>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
