import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface InquiryInput {
    orderDetails: string;
    name: string;
    email: string;
    message: string;
    companyName: string;
    phoneNumber: string;
}
export interface Inquiry {
    submitted: Time;
    orderDetails: string;
    name: string;
    email: string;
    message: string;
    companyName: string;
    phoneNumber: string;
}
export type Time = bigint;
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    submitInquiry(input: InquiryInput): Promise<string>;
}
