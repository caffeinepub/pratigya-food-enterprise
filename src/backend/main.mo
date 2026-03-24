import Array "mo:core/Array";
import List "mo:core/List";
import Order "mo:core/Order";
import Text "mo:core/Text";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";

actor {
  type Inquiry = {
    name : Text;
    email : Text;
    phoneNumber : Text;
    companyName : Text;
    orderDetails : Text;
    message : Text;
    submitted : Time.Time;
  };

  module Inquiry {
    public func compare(inquiry1 : Inquiry, inquiry2 : Inquiry) : Order.Order {
      Text.compare(inquiry1.email, inquiry2.email);
    };
  };

  let inquiries = List.empty<Inquiry>();

  public type InquiryInput = {
    name : Text;
    email : Text;
    phoneNumber : Text;
    companyName : Text;
    orderDetails : Text;
    message : Text;
  };

  public shared ({ caller }) func submitInquiry(input : InquiryInput) : async Text {
    let inquiry : Inquiry = {
      input with
      submitted = Time.now();
    };
    inquiries.add(inquiry);
    "Inquiry submitted successfully!";
  };

  public query ({ caller }) func getAllInquiries() : async [Inquiry] {
    if (inquiries.isEmpty()) { Runtime.trap("No inquiries have been submitted yet.") };
    inquiries.toArray().sort(); // implicitly uses default comparison function
  };
};
