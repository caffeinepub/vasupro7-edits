import List "mo:core/List";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import InviteLinksModule "invite-links/invite-links-module";
import Random "mo:core/Random";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // User Profile Management
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Waitlist Management
  type WaitlistEntry = {
    name : Text;
    email : Text;
    timestamp : Time.Time;
  };

  module WaitlistEntry {
    public func compare(w1 : WaitlistEntry, w2 : WaitlistEntry) : Order.Order {
      Int.compare(w1.timestamp, w2.timestamp);
    };
  };

  let waitlistEntries = List.empty<WaitlistEntry>();

  // Public function - anyone including guests can join waitlist
  public shared ({ caller }) func joinWaitlist(name : Text, email : Text) : async () {
    let entry : WaitlistEntry = {
      name;
      email;
      timestamp = Time.now();
    };
    waitlistEntries.add(entry);
  };

  public query ({ caller }) func getTotalWaitlistCount() : async Nat {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view waitlist count");
    };
    waitlistEntries.size();
  };

  public query ({ caller }) func getAllWaitlistEntries() : async [WaitlistEntry] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view waitlist entries");
    };
    waitlistEntries.toArray().sort();
  };

  // FAQ Management
  type FAQItem = {
    question : Text;
    answer : Text;
  };

  let faqs = Map.empty<Nat, FAQItem>();

  public shared ({ caller }) func addOrUpdateFAQ(id : Nat, question : Text, answer : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can manage FAQs");
    };
    let faq : FAQItem = {
      question;
      answer;
    };
    faqs.add(id, faq);
  };

  public shared ({ caller }) func removeFAQ(id : Nat) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can remove FAQs");
    };
    faqs.remove(id);
  };

  // Public function - anyone including guests can read FAQs
  public query ({ caller }) func getAllFAQs() : async [FAQItem] {
    faqs.values().toArray();
  };

  // Contact/Support Message Management
  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactMessage {
    public func compare(c1 : ContactMessage, c2 : ContactMessage) : Order.Order {
      Int.compare(c1.timestamp, c2.timestamp);
    };
  };

  let contactMessages = List.empty<ContactMessage>();

  // Public function - anyone including guests can submit contact messages
  public shared ({ caller }) func submitContactMessage(name : Text, email : Text, message : Text) : async () {
    let contact : ContactMessage = {
      name;
      email;
      message;
      timestamp = Time.now();
    };
    contactMessages.add(contact);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view contact messages");
    };
    contactMessages.toArray().sort();
  };

  // Invite link and RSVP system state
  let inviteState = InviteLinksModule.initState();

  public shared ({ caller }) func generateInviteCode() : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can generate invite codes");
    };
    let blob = await Random.blob();
    let code = InviteLinksModule.generateUUID(blob);
    InviteLinksModule.generateInviteCode(inviteState, code);
    code;
  };

  public shared func submitRSVP(name : Text, attending : Bool, inviteCode : Text) : async () {
    InviteLinksModule.submitRSVP(inviteState, name, attending, inviteCode);
  };

  public query ({ caller }) func getAllRSVPs() : async [InviteLinksModule.RSVP] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view RSVPs");
    };
    InviteLinksModule.getAllRSVPs(inviteState);
  };

  public query ({ caller }) func getInviteCodes() : async [InviteLinksModule.InviteCode] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view invite codes");
    };
    InviteLinksModule.getInviteCodes(inviteState);
  };
};
