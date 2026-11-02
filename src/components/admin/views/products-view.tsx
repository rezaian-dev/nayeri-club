"use client";

import * as React from "react";
import Image from "next/image";
import { App, Button, Card, Col, Drawer, Form, Input, InputNumber, Row, Segmented, Select, Space, Switch, Table, Tag, Tooltip } from "antd";
import { EditOutlined, PlusOutlined, SearchOutlined } from "@ant-design/icons";
import type { TableColumnsType } from "antd";

import { fmtNumber, productTone } from "@/components/admin/format";
import { PageHeader } from "@/components/admin/views/page-header";
import { productRows, productStatusLabels, type AdminProductRow, type ProductStatus } from "@/lib/data/admin";

type Filter = "all" | ProductStatus;

const filters: { value: Filter; label: string }[] = [
  { value: "all", label: "همه" },
  { value: "active", label: "فعال" },
  { value: "draft", label: "پیش‌نویس" },
  { value: "archived", label: "بایگانی" },
];

function ProductForm({ row, onSaved }: { row: AdminProductRow | null; onSaved: () => void }) {
  const { message } = App.useApp();
  const [form] = Form.useForm();
  return (
    <Form
      form={form}
      layout="vertical"
      requiredMark="optional"
      initialValues={
        row
          ? { name: row.name, ref: row.ref, collection: row.collection, price: row.price, stock: row.stock, status: row.status, featured: row.status === "active" }
          : { status: "draft", stock: 0, featured: false }
      }
      onFinish={() => {
        message.success(row ? "تغییرات ذخیره شد" : "محصول جدید پیش‌نویس شد");
        onSaved();
      }}
    >
      <Form.Item name="name" label="نام محصول" rules={[{ required: true, message: "نام محصول را وارد کنید" }]}>
        <Input placeholder="مثلاً میراژ ۰۱" />
      </Form.Item>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item name="ref" label="شماره‌ی مرجع" rules={[{ required: true, message: "الزامی است" }]}>
            <Input placeholder="NY-0000" dir="ltr" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="collection" label="کالکشن" rules={[{ required: true, message: "انتخاب کنید" }]}>
            <Select
              placeholder="انتخاب"
              options={[
                { value: "کلاسیک", label: "کلاسیک" },
                { value: "اسکلتون", label: "اسکلتون" },
                { value: "اسپرت", label: "اسپرت" },
                { value: "میراث", label: "میراث" },
              ]}
            />
          </Form.Item>
        </Col>
      </Row>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item name="price" label="قیمت (تومان)" rules={[{ required: true, message: "قیمت را وارد کنید" }]}>
            <InputNumber className="!w-full" min={0} step={1_000_000} formatter={(v) => `${v ?? ""}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")} parser={(v) => Number((v ?? "").replace(/,/g, "")) as never} />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item name="stock" label="موجودی">
            <InputNumber className="!w-full" min={0} />
          </Form.Item>
        </Col>
      </Row>
      <Form.Item name="status" label="وضعیت انتشار">
        <Segmented block options={(Object.keys(productStatusLabels) as ProductStatus[]).map((k) => ({ value: k, label: productStatusLabels[k] }))} />
      </Form.Item>
      <Form.Item name="featured" label="نمایش در صفحه‌ی اصلی" valuePropName="checked" className="!mb-6">
        <Switch />
      </Form.Item>
      <Space className="w-full" direction="vertical" size={8}>
        <Button type="primary" htmlType="submit" block size="large">
          {row ? "ذخیره‌ی تغییرات" : "افزودن محصول"}
        </Button>
      </Space>
    </Form>
  );
}

export function ProductsView() {
  const [filter, setFilter] = React.useState<Filter>("all");
  const [query, setQuery] = React.useState("");
  const [editing, setEditing] = React.useState<AdminProductRow | null | "new">(null);

  const rows = productRows.filter(
    (row) =>
      (filter === "all" || row.status === filter) &&
      (query.trim() === "" || row.name.includes(query.trim()) || row.ref.toLowerCase().includes(query.trim().toLowerCase())),
  );

  const columns: TableColumnsType<AdminProductRow> = [
    {
      title: "محصول",
      key: "product",
      fixed: "start",
      width: 260,
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <div className="relative size-12 shrink-0 overflow-hidden rounded-xl border border-border bg-background">
            <Image src={`/images/products/${row.slug}.png`} alt="" fill sizes="48px" className="object-cover" />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="truncate font-medium">{row.name}</div>
            <div className="font-latin text-[12px] text-muted-foreground">{row.ref}</div>
          </div>
        </div>
      ),
    },
    { title: "کالکشن", dataIndex: "collection", key: "collection", responsive: ["md"], render: (v: string) => <Tag className="!m-0">{v}</Tag> },
    {
      title: "قیمت",
      dataIndex: "price",
      key: "price",
      sorter: (a, b) => a.price - b.price,
      align: "end",
      render: (v: number) => <span className="tnum font-medium">{fmtNumber(v / 1_000_000)} م</span>,
    },
    {
      title: "موجودی",
      dataIndex: "stock",
      key: "stock",
      sorter: (a, b) => a.stock - b.stock,
      responsive: ["sm"],
      render: (v: number) => <Tag color={v === 0 ? "error" : v <= 3 ? "warning" : "success"} variant="filled" className="!m-0 tnum">{v === 0 ? "ناموجود" : `${fmtNumber(v)} عدد`}</Tag>,
    },
    { title: "فروش", dataIndex: "sold", key: "sold", responsive: ["lg"], align: "end", sorter: (a, b) => a.sold - b.sold, render: (v: number) => <span className="tnum">{fmtNumber(v)}</span> },
    { title: "وضعیت", dataIndex: "status", key: "status", render: (v: ProductStatus) => <Tag color={productTone[v]} variant={v === "active" ? "filled" : "outlined"} className="!m-0">{productStatusLabels[v]}</Tag> },
    {
      title: "",
      key: "actions",
      fixed: "end",
      width: 56,
      render: (_, row) => (
        <Tooltip title="ویرایش">
          <Button type="text" aria-label={`ویرایش ${row.name}`} icon={<EditOutlined />} onClick={() => setEditing(row)} />
        </Tooltip>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="محصولات"
        description="کاتالوگ قطعه‌ها، موجودی و وضعیت انتشار در وب‌سایت."
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setEditing("new")}>
            افزودن محصول
          </Button>
        }
      />

      <Card styles={{ body: { padding: 0 } }}>
        <div className="flex flex-col gap-3 border-b border-border p-4 md:flex-row md:items-center md:justify-between">
          <Segmented value={filter} onChange={(v) => setFilter(v as Filter)} options={filters} className="max-w-full overflow-x-auto" />
          <Input
            allowClear
            prefix={<SearchOutlined className="text-muted-foreground" />}
            placeholder="جست‌وجو با نام یا شماره‌ی مرجع"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="md:!w-72"
          />
        </div>
        <Table
          rowKey="slug"
          columns={columns}
          dataSource={rows}
          scroll={{ x: 640 }}
          pagination={{ pageSize: 8, showSizeChanger: false, hideOnSinglePage: true }}
          locale={{ emptyText: "محصولی با این مشخصات پیدا نشد" }}
        />
      </Card>

      <Drawer
        open={editing !== null}
        onClose={() => setEditing(null)}
        title={editing === "new" || editing === null ? "محصول جدید" : `ویرایش ${editing.name}`}
        placement="left"
        size={drawerWidth()}
        destroyOnHidden
      >
        {editing !== null && (
          <ProductForm key={editing === "new" ? "new" : editing.slug} row={editing === "new" ? null : editing} onSaved={() => setEditing(null)} />
        )}
      </Drawer>
    </div>
  );
}

/** Drawer width: full width on phones, 440px from `sm` upward. */
function drawerWidth() {
  return typeof window !== "undefined" && window.innerWidth < 640 ? "100%" : 440;
}
