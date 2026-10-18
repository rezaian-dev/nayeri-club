"use client";

import * as React from "react";
import { App, Button, Card, Col, Form, Input, Row, Switch, Tabs, Typography } from "antd";

import { PageHeader } from "@/components/admin/views/page-header";

const notificationRows = [
  { key: "order", title: "سفارش جدید", hint: "با هر پرداخت موفق" },
  { key: "message", title: "پیام تازه از کانال‌ها", hint: "اینستاگرام، واتس‌اپ، تلگرام و روبیکا" },
  { key: "stock", title: "هشدار موجودی", hint: "وقتی موجودی قطعه به ۳ عدد یا کمتر برسد" },
  { key: "weekly", title: "گزارش هفتگی", hint: "هر شنبه صبح، خلاصه‌ی فروش و ترافیک" },
];

function SaveBar({ onSave }: { onSave: () => void }) {
  return (
    <div className="flex justify-end pt-2">
      <Button type="primary" onClick={onSave}>
        ذخیره‌ی تغییرات
      </Button>
    </div>
  );
}

export function SettingsView() {
  const { message } = App.useApp();
  const saved = () => message.success("تنظیمات ذخیره شد");

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="تنظیمات" description="اطلاعات گالری، اعلان‌ها و کانال‌های ارتباطی." />

      <Card>
        <Tabs
          items={[
            {
              key: "general",
              label: "اطلاعات گالری",
              children: (
                <Form layout="vertical" requiredMark="optional" onFinish={saved} initialValues={{ name: "گالری ساعت نیر‌ی", phone: "۰۲۱ ۲۲۶۰ ۰۰۰۰", email: "hello@nayeri.watch", address: "تهران، خیابان فرشته، پلاک ۲۴", hours: "شنبه تا پنجشنبه، ۱۱ تا ۲۰" }}>
                  <Row gutter={16}>
                    <Col xs={24} md={12}>
                      <Form.Item name="name" label="نام گالری" rules={[{ required: true }]}><Input /></Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item name="email" label="ایمیل" rules={[{ required: true, type: "email", message: "ایمیل معتبر وارد کنید" }]}><Input dir="ltr" /></Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item name="phone" label="تلفن"><Input dir="ltr" /></Form.Item>
                    </Col>
                    <Col xs={24} md={12}>
                      <Form.Item name="hours" label="ساعت کاری"><Input /></Form.Item>
                    </Col>
                    <Col span={24}>
                      <Form.Item name="address" label="نشانی"><Input.TextArea rows={2} /></Form.Item>
                    </Col>
                  </Row>
                  <Form.Item className="!mb-0 flex justify-end">
                    <Button type="primary" htmlType="submit">ذخیره‌ی تغییرات</Button>
                  </Form.Item>
                </Form>
              ),
            },
            {
              key: "notifications",
              label: "اعلان‌ها",
              children: (
                <div className="flex flex-col divide-y divide-border">
                  {notificationRows.map((row, i) => (
                    <div key={row.key} className="flex items-center justify-between gap-4 py-4">
                      <div className="min-w-0">
                        <Typography.Text strong className="block">{row.title}</Typography.Text>
                        <Typography.Text type="secondary" className="text-[12px]">{row.hint}</Typography.Text>
                      </div>
                      <Switch defaultChecked={i !== 3} aria-label={row.title} />
                    </div>
                  ))}
                  <SaveBar onSave={saved} />
                </div>
              ),
            },
            {
              key: "channels",
              label: "کانال‌های ارتباطی",
              children: (
                <Form layout="vertical" onFinish={saved} initialValues={{ instagram: "instagram.com/nayeri.watch", whatsapp: "wa.me/982122600000", telegram: "t.me/nayeri_watch", rubika: "rubika.ir/nayeriwatch" }}>
                  <Row gutter={16}>
                    {[
                      { name: "instagram", label: "اینستاگرام" },
                      { name: "whatsapp", label: "واتس‌اپ" },
                      { name: "telegram", label: "تلگرام" },
                      { name: "rubika", label: "روبیکا" },
                    ].map((c) => (
                      <Col xs={24} md={12} key={c.name}>
                        <Form.Item name={c.name} label={c.label}><Input dir="ltr" /></Form.Item>
                      </Col>
                    ))}
                  </Row>
                  <Form.Item className="!mb-0 flex justify-end">
                    <Button type="primary" htmlType="submit">ذخیره‌ی تغییرات</Button>
                  </Form.Item>
                </Form>
              ),
            },
          ]}
        />
      </Card>
    </div>
  );
}
