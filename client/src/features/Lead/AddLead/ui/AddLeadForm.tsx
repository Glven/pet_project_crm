import type {FC} from "react";
import {Button, DatePicker, Flex, Form, Input, TimePicker} from "antd";
import {ClientSelect} from "@/features/Client/ClientSelect";
import {ServiceSelect} from "@/features/Service/ServiceSelect";
import cls from "./AddLeadForm.module.sass";
import {clsx} from "clsx";
import {useAddLeadForm} from "@/features/Lead/AddLead";



export const AddLeadForm:FC = () => {

    const {
        form,
        handleReset,
        disabledDate,
        handleDateChange,
        handleTimeChange,
        validateTimeSlot,
        handleChangeService,
        selectedDate,
        serviceIds,
        handleSubmit
    } = useAddLeadForm()


    return (
        <Form
            layout={"vertical"}
            form={form}
            onFinish={handleSubmit}
        >

            <ClientSelect form={form}/>
            <ServiceSelect handleChange={handleChangeService}/>

            <Flex className={cls.pickers}>
                {serviceIds.length !== 0 &&
                    <Form.Item
                        name={'date'}
                        label={'Выберите дату'}
                        className={cls.pickers__item}
                        rules={[{
                            required: true,
                            message: "Это поле необходимо заполнить"
                        }]}
                    >
                        <DatePicker
                            disabledDate={disabledDate}
                            showToday={false}
                            placeholder={'ГГГГ-ММ-ДД'}
                            onChange={handleDateChange}
                            className={cls.pickers__item}
                        />
                    </Form.Item>
                }
                {selectedDate &&
                    <Form.Item
                        name={'time'}
                        label={'Выберите время'}
                        className={cls.pickers__item}
                        rules={[
                            {
                                required: true,
                                message: "Это поле необходимо заполнить"
                            },
                            {
                                validator: validateTimeSlot
                            }
                        ]}
                    >
                        <TimePicker
                            showNow={false}
                            format={'HH:mm'}
                            onChange={handleTimeChange}
                            placeholder={'00:00'}
                            minuteStep={5}
                            className={cls.pickers__item}
                        />
                    </Form.Item>
                }
            </Flex>
            <Form.Item
                name={'comment'}
                label={'Комментарий'}
            >
                <Input.TextArea
                    rows={6}
                    className={cls.input}
                />
            </Form.Item>
            <Form.Item>
                <Flex className={cls.buttons}>
                    <Button
                        type={"primary"}
                        className={clsx('custom-btn', cls.buttons__btn)}
                        htmlType={'submit'}
                    >
                        Добавить
                    </Button>
                    <Button
                        danger
                        className={cls.buttons__btn}
                        onClick={handleReset}
                    >
                        Отменить
                    </Button>
                </Flex>
            </Form.Item>
        </Form>
    )
}