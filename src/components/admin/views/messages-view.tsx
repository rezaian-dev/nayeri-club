"use client";

import * as React from "react";
import { App, Avatar, Button, Card, Empty, Input, Listy, Tag, Typography } from "antd";
import { MessageOutlined, SearchOutlined, SendOutlined } from "@ant-design/icons";

import { PageHeader } from "@/components/admin/views/page-header";
import { messages as initial, type AdminMessage } from "@/lib/data/admin";

function Thread({ item }: { item: AdminMessage }) {
  const { message } = App.useApp();
  const [reply, setReply] = React.useState("");
  return (
    <div className="flex h-full flex-col gap-5">
      <div className="flex items-center gap-3">
        <Avatar size={48} className="bg-[linear-gradient(120deg,var(--iris),var(--aqua))] text-base">
          {item.name.charAt(0)}
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[15px] font-semibold">{item.name}</div>
          <div className="flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
            <span dir="ltr" className="font-latin">{item.handle}</span>
            <Tag className="!m-0">{item.channel}</Tag>
            <span className="tnum">{item.date}</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-background/60 p-4">
        <Typography.Text strong className="block text-[14px]">{item.subject}</Typography.Text>
        <Typography.Paragraph className="!mb-0 !mt-2 text-[13.5px] leading-7 text-muted-foreground">{item.excerpt}</Typography.Paragraph>
      </div>

      <div className="mt-auto flex flex-col gap-3">
        <Input.TextArea
          rows={4}
          value={reply}
          onChange={(e) => setReply(e.target.value)}
          placeholder="پاسخ خود را بنویسید…"
          aria-label="متن پاسخ"
        />
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] text-muted-foreground">پاسخ از همان کانال ارسال می‌شود</span>
          <Button
            type="primary"
            icon={<SendOutlined />}
            disabled={reply.trim().length < 2}
            onClick={() => {
              message.success("پاسخ ارسال شد");
              setReply("");
            }}
          >
            ارسال پاسخ
          </Button>
        </div>
      </div>
    </div>
  );
}

export function MessagesView() {
  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState(initial[0]?.id ?? "");
  const rows = initial.filter((m) => `${m.name}${m.subject}`.includes(query.trim()));
  const active = initial.find((m) => m.id === activeId) ?? null;

  return (
    <div className="flex flex-col gap-5">
      <PageHeader title="پیام‌ها" description="گفتگوهای اینستاگرام، واتس‌اپ، تلگرام، روبیکا و فرم سایت در یک صندوق." />

      <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
        <Card styles={{ body: { padding: 0 } }} className="lg:h-[640px]">
          <div className="border-b border-border p-3">
            <Input allowClear prefix={<SearchOutlined className="text-muted-foreground" />} placeholder="جست‌وجوی گفتگو" value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          {rows.length === 0 ? (
            <Empty className="py-10" image={Empty.PRESENTED_IMAGE_SIMPLE} description="گفتگویی پیدا نشد" />
          ) : (
            <Listy
              className="max-h-[420px] overflow-y-auto lg:max-h-[576px]"
              items={rows}
              rowKey="id"
              virtual={false}
              itemRender={(item) => {
                const isActive = item.id === activeId;
                return (
                  <button
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`flex w-full cursor-pointer items-start gap-3 border-b border-border px-4 py-3 text-start transition-colors last:border-0 ${isActive ? "bg-[rgba(139,125,255,0.12)]" : "hover:bg-foreground/[0.03]"}`}
                  >
                    <div className="relative shrink-0">
                      <Avatar className="bg-[linear-gradient(120deg,var(--iris),var(--aqua))]">{item.name.charAt(0)}</Avatar>
                      {item.unread && <span className="absolute -end-0.5 -top-0.5 size-2.5 rounded-full border-2 border-card bg-iris" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className={`truncate ${item.unread ? "font-semibold" : "font-medium"}`}>{item.name}</span>
                        <span className="shrink-0 text-[11px] text-muted-foreground">{item.date}</span>
                      </div>
                      <div className="flex flex-col gap-1">
                        <span className="truncate text-[12px]">{item.subject}</span>
                        <span className="truncate text-[12px] text-muted-foreground">{item.excerpt}</span>
                      </div>
                    </div>
                  </button>
                );
              }}
            />
          )}
        </Card>

        <Card className="min-h-[420px] lg:h-[640px]">
          {active ? (
            <Thread key={active.id} item={active} />
          ) : (
            <Empty image={<MessageOutlined className="text-4xl text-muted-foreground" />} description="یک گفتگو را انتخاب کنید" />
          )}
        </Card>
      </div>
    </div>
  );
}
