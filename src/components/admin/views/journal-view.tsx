"use client";

import * as React from "react";
import Link from "next/link";
import { App, Button, Card, Form, Input, Modal, Segmented, Select, Table, Tag } from "antd";
import { EditOutlined, EyeOutlined, PlusOutlined } from "@ant-design/icons";
import type { TableColumnsType } from "antd";

import { fmtNumber } from "@/components/admin/format";
import { PageHeader } from "@/components/admin/views/page-header";
import { journalRows, type JournalStatus } from "@/lib/data/admin";

type Row = (typeof journalRows)[number];

function PostForm({ onSaved }: { onSaved: () => void }) {
  const { message } = App.useApp();
  return (
    <Form
      layout="vertical"
      requiredMark="optional"
      initialValues={{ status: "draft", category: "فرهنگ زمان" }}
      onFinish={() => {
        message.success("مقاله ذخیره شد");
        onSaved();
      }}
    >
      <Form.Item name="title" label="عنوان مقاله" rules={[{ required: true, message: "عنوان را وارد کنید" }]}>
        <Input placeholder="مثلاً: چرا تنظیم در شش موقعیت مهم است؟" />
      </Form.Item>
      <div className="grid gap-x-4 sm:grid-cols-2">
        <Form.Item name="category" label="دسته‌بندی">
          <Select options={["فرهنگ زمان", "ساخت", "طراحی", "تاریخچه"].map((v) => ({ value: v, label: v }))} />
        </Form.Item>
        <Form.Item name="reading" label="زمان مطالعه (دقیقه)">
          <Input dir="ltr" placeholder="6" />
        </Form.Item>
      </div>
      <Form.Item name="status" label="وضعیت انتشار">
        <Segmented block options={[{ value: "draft", label: "پیش‌نویس" }, { value: "published", label: "منتشر شود" }]} />
      </Form.Item>
      <Button type="primary" htmlType="submit" block size="large">
        ذخیره‌ی مقاله
      </Button>
    </Form>
  );
}

export function JournalView() {
  const [filter, setFilter] = React.useState<JournalStatus | "all">("all");
  const [open, setOpen] = React.useState(false);
  const rows = filter === "all" ? journalRows : journalRows.filter((r) => r.status === filter);

  const columns: TableColumnsType<Row> = [
    {
      title: "عنوان",
      dataIndex: "title",
      key: "title",
      render: (v: string, row) => (
        <div className="leading-tight">
          <div className="font-medium">{v}</div>
          <div className="font-latin text-[12px] text-muted-foreground">/journal/{row.slug}</div>
        </div>
      ),
    },
    { title: "دسته", dataIndex: "category", key: "category", responsive: ["md"], render: (v: string) => <Tag className="!m-0">{v}</Tag> },
    { title: "مطالعه", dataIndex: "reading", key: "reading", responsive: ["lg"], render: (v: string) => <span className="tnum">{v}</span> },
    { title: "بازدید", dataIndex: "views", key: "views", align: "end", sorter: (a, b) => a.views - b.views, render: (v: number) => <span className="tnum">{fmtNumber(v)}</span> },
    {
      title: "وضعیت",
      dataIndex: "status",
      key: "status",
      render: (v: JournalStatus) => <Tag color={v === "published" ? "success" : "default"} variant={v === "published" ? "filled" : "outlined"} className="!m-0">{v === "published" ? "منتشر شده" : "پیش‌نویس"}</Tag>,
    },
    {
      title: "",
      key: "actions",
      fixed: "end",
      width: 96,
      render: (_, row) => (
        <div className="flex justify-end gap-1">
          <Link href={`/journal/${row.slug}`} aria-label="مشاهده در سایت" className="grid size-8 place-items-center rounded-lg text-muted-foreground hover:bg-foreground/5 hover:text-foreground">
            <EyeOutlined />
          </Link>
          <Button type="text" aria-label={`ویرایش ${row.title}`} icon={<EditOutlined />} onClick={() => setOpen(true)} />
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-5">
      <PageHeader
        title="ژورنال"
        description="یادداشت‌ها و مقالات بخش ژورنال نیر‌ی؛ انتشار، پیش‌نویس و آمار بازدید."
        actions={
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setOpen(true)}>
            مقاله‌ی جدید
          </Button>
        }
      />

      <Card styles={{ body: { padding: 0 } }}>
        <div className="border-b border-border p-4">
          <Segmented
            value={filter}
            onChange={(v) => setFilter(v as typeof filter)}
            options={[
              { value: "all", label: "همه" },
              { value: "published", label: "منتشر شده" },
              { value: "draft", label: "پیش‌نویس" },
            ]}
          />
        </div>
        <Table rowKey="slug" columns={columns} dataSource={rows} scroll={{ x: 620 }} pagination={false} />
      </Card>

      <Modal title="مقاله‌ی جدید" open={open} onCancel={() => setOpen(false)} footer={null} destroyOnHidden width={520}>
        <PostForm onSaved={() => setOpen(false)} />
      </Modal>
    </div>
  );
}
