import React, { useMemo } from 'react'
import { Button, Checkbox, DatePicker, Form, Input, InputNumber, Modal, Typography } from 'antd'
import dayjs, { Dayjs } from 'dayjs'

type FormShape = {
  fullName: string
  phone: string
  guests: number
  eventDate: Dayjs
  address: string
  eventType: string
  consult?: boolean
}

export default function App() {
  const [form] = Form.useForm<FormShape>()

  const initialValues = useMemo<FormShape>(() => ({
    fullName: '',
    phone: '',
    guests: 0,
    eventDate: dayjs(),
    address: '',
    eventType: '',
    consult: true,
  }), [])

  const onFinish = (values: FormShape) => {
    Modal.info({
      title: 'Thông tin đã nhập',
      content: (
        <div>
          <p><strong>Họ và tên:</strong> {values.fullName}</p>
          <p><strong>Số điện thoại:</strong> {values.phone}</p>
          <p><strong>Số lượng khách:</strong> {values.guests}</p>
          <p><strong>Ngày tổ chức:</strong> {values.eventDate?.format('YYYY-MM-DD')}</p>
          <p><strong>Địa chỉ:</strong> {values.address}</p>
          <p><strong>Loại sự kiện:</strong> {values.eventType}</p>
          <p><strong>Tư vấn trọn gói:</strong> {values.consult ? 'Có' : 'Không'}</p>
        </div>
      ),
      okText: 'OK',
    })
  }

  return (
    <div className='bg-red-500'>
      <div style={{ width: '100%', maxWidth: 880, background: '#fff', border: '1px solid #e5e7eb', borderRadius: 16, boxShadow: '0 12px 30px rgba(16,24,40,.08)', padding: 24 }}>
        <div style={{ textAlign: 'center', marginBottom: 16 }}>
          <Typography.Title level={3} style={{ marginBottom: 8 }}>Đăng ký sự kiện</Typography.Title>
          <Typography.Paragraph type="secondary" style={{ margin: 0 }}>
            Điền đầy đủ thông tin. Nếu thiếu, lỗi sẽ hiển thị ngay dưới ô nhập.
          </Typography.Paragraph>
        </div>

        <Form<FormShape>
          layout="vertical"
          form={form}
          initialValues={initialValues}
          onFinish={onFinish}
          requiredMark={false}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 16
          }}>
            <Form.Item
              name="fullName"
              label="Họ và tên"
              rules={[{ required: true, message: 'Họ tên không hợp lệ' }, { min: 2, message: 'Họ tên không hợp lệ' }]}
            >
              <Input placeholder="Nhập họ và tên" />
            </Form.Item>

            <Form.Item
              name="guests"
              label="Số lượng khách"
              rules={[
                { required: true, message: 'Số lượng không hợp lệ' },
                { validator: (_, v) => (typeof v === 'number' && v > 0) ? Promise.resolve() : Promise.reject(new Error('Số lượng không hợp lệ')) }
              ]}
            >
              <InputNumber min={1} style={{ width: '100%' }} placeholder="Nhập số lượng khách" />
            </Form.Item>

            <Form.Item
              name="phone"
              label="Số điện thoại"
              rules={[
                { required: true, message: 'Số điện thoại không hợp lệ' },
                { pattern: /^(0|\+?\d{1,3})?\d{9,11}$/, message: 'Số điện thoại không hợp lệ' }
              ]}
            >
              <Input placeholder="Nhập số điện thoại" />
            </Form.Item>

            <Form.Item
              name="eventDate"
              label="Ngày tổ chức sự kiện"
              rules={[{ required: true, message: 'Ngày không hợp lệ' }]}
            >
              <DatePicker format="DD/MM/YYYY" style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item name="address" label="Địa chỉ" rules={[{ required: true, message: 'Địa chỉ không hợp lệ' }]} style={{ gridColumn: '1 / -1' }}>
              <Input placeholder="Nhập địa chỉ" />
            </Form.Item>

            <Form.Item name="eventType" label="Loại sự kiện" rules={[{ required: true, message: 'Loại sự kiện không hợp lệ' }]} style={{ gridColumn: '1 / -1' }}>
              <Input placeholder="Nhập loại sự kiện" />
            </Form.Item>
          </div>

          <Form.Item name="consult" valuePropName="checked" style={{ marginBottom: 24 }}>
            <Checkbox>Nhận tư vấn trọn gói sự kiện (MC, ánh sáng, sân khấu,…)</Checkbox>
          </Form.Item>

          <div style={{ textAlign: 'center' }}>
            <Button type="primary" htmlType="submit" size="large">GỬI THÔNG TIN</Button>
          </div>
        </Form>
      </div>
    </div>
  )
}
