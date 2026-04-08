import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Int "mo:core/Int";
import Set "mo:core/Set";
import Migration "Migration";


actor {
  // ── Types ──────────────────────────────────────────────────────────────────

  type SocialLink = { name : Text; url : Text };
  module SocialLink {
    public func compare(a : SocialLink, b : SocialLink) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type ArtistLink = { name : Text; url : Text };
  module ArtistLink {
    public func compare(a : ArtistLink, b : ArtistLink) : Order.Order {
      Text.compare(a.name, b.name);
    };
  };

  type Zine = {
    title : Text;
    description : Text;
    coverImage : Text;
    pageImages : [Text];
    attachments : [Text];
    artistLinks : [ArtistLink];
    socialLinks : [SocialLink];
    createdAt : Int;
  };

  public type CommunityPost = {
    platform : Text;
    url : Text;
    caption : Text;
    mediaUrl : Text;
    createdAt : Int;
  };

  module CommunityPost {
    public func compareByTimestampDesc(
      a : (Text, CommunityPost),
      b : (Text, CommunityPost),
    ) : Order.Order {
      Int.compare(b.1.createdAt, a.1.createdAt);
    };
  };

  public type UserProfile = {
    name : Text;
  };

  public type IssueBoardPost = {
    socialHandle : Text;
    message : Text;
    mediaUrls : [Text];
    fileUrls : [Text];
    createdAt : Int;
  };

  module IssueBoardPost {
    public func compareByTimestampDesc(
      a : (Text, IssueBoardPost),
      b : (Text, IssueBoardPost),
    ) : Order.Order {
      Int.compare(b.1.createdAt, a.1.createdAt);
    };
  };

  // ── State ──────────────────────────────────────────────────────────────────

  let zines = Map.empty<Text, Zine>();
  let socialLinks = Map.empty<Text, SocialLink>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  let communityPosts = Map.empty<Text, CommunityPost>();
  let issueBoardPosts = Map.empty<Text, IssueBoardPost>();
  let admins = Set.empty<Principal>();

  var aboutPage : Text = "Welcome to Moazine";
  var idCounter = 0;

  // ── Helpers ────────────────────────────────────────────────────────────────

  func getUniqueId() : Text {
    idCounter += 1;
    idCounter.toText();
  };

  func isAdmin(caller : Principal) : Bool {
    admins.contains(caller);
  };

  func requireAdmin(caller : Principal) {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: admin only");
    };
  };

  // ── Admin management ───────────────────────────────────────────────────────

  public shared ({ caller }) func addAdmin(user : Principal) : async () {
    requireAdmin(caller);
    admins.add(user);
  };

  public shared ({ caller }) func removeAdmin(user : Principal) : async () {
    requireAdmin(caller);
    admins.remove(user);
  };

  public query ({ caller }) func isCallerAdmin() : async Bool {
    isAdmin(caller);
  };

  // ── User profile management ────────────────────────────────────────────────

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (not Principal.equal(caller, user) and not isAdmin(caller)) {
      Runtime.trap("Unauthorized: can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    userProfiles.add(caller, profile);
  };

  // ── Zine CRUD ──────────────────────────────────────────────────────────────

  public shared ({ caller }) func createZine(
    title : Text,
    description : Text,
    coverImage : Text,
    pageImages : [Text],
    attachments : [Text],
    artistLinks : [ArtistLink],
    socialLinks_ : [SocialLink],
  ) : async Text {
    requireAdmin(caller);
    let zine : Zine = {
      title;
      description;
      coverImage;
      pageImages;
      attachments;
      artistLinks;
      socialLinks = socialLinks_;
      createdAt = Time.now();
    };
    let id = getUniqueId();
    zines.add(id, zine);
    id;
  };

  public query func getZine(id : Text) : async ?Zine {
    zines.get(id);
  };

  public query func listZines() : async [(Text, Zine)] {
    zines.toArray();
  };

  public shared ({ caller }) func updateZine(id : Text, zine : Zine) : async () {
    requireAdmin(caller);
    if (not zines.containsKey(id)) {
      Runtime.trap("Zine not found");
    };
    zines.add(id, zine);
  };

  public shared ({ caller }) func deleteZine(id : Text) : async () {
    requireAdmin(caller);
    zines.remove(id);
  };

  // ── Social links ───────────────────────────────────────────────────────────

  public shared ({ caller }) func addSocialLink(name : Text, url : Text) : async SocialLink {
    requireAdmin(caller);
    let link : SocialLink = { name; url };
    socialLinks.add(name, link);
    link;
  };

  public query func getAllSocialLinks() : async [SocialLink] {
    socialLinks.values().toArray().sort(SocialLink.compare);
  };

  public shared ({ caller }) func deleteSocialLink(name : Text) : async () {
    requireAdmin(caller);
    socialLinks.remove(name);
  };

  // ── About page ─────────────────────────────────────────────────────────────

  public shared ({ caller }) func updateAboutPage(text : Text) : async Text {
    requireAdmin(caller);
    aboutPage := text;
    text;
  };

  public query func getAboutPage() : async Text {
    aboutPage;
  };

  // ── Community posts — admin only for write ────────────────────────────────

  public shared ({ caller }) func addCommunityPost(
    platform : Text,
    url : Text,
    caption : Text,
    mediaUrl : Text,
  ) : async Text {
    requireAdmin(caller);
    let post : CommunityPost = {
      platform;
      url;
      caption;
      mediaUrl;
      createdAt = Time.now();
    };
    let id = getUniqueId();
    communityPosts.add(id, post);
    id;
  };

  public query func listCommunityPosts() : async [(Text, CommunityPost)] {
    communityPosts.toArray().sort(CommunityPost.compareByTimestampDesc);
  };

  public shared ({ caller }) func deleteCommunityPost(id : Text) : async () {
    requireAdmin(caller);
    communityPosts.remove(id);
  };

  // ── Issue board posts — open to everyone ──────────────────────────────────

  public shared func addIssueBoardPost(
    socialHandle : Text,
    message : Text,
    mediaUrls : [Text],
    fileUrls : [Text],
  ) : async Text {
    let post : IssueBoardPost = {
      socialHandle;
      message;
      mediaUrls;
      fileUrls;
      createdAt = Time.now();
    };
    let id = getUniqueId();
    issueBoardPosts.add(id, post);
    id;
  };

  public query func listIssueBoardPosts() : async [(Text, IssueBoardPost)] {
    issueBoardPosts.toArray().sort(IssueBoardPost.compareByTimestampDesc);
  };

  public shared func deleteIssueBoardPost(id : Text) : async () {
    issueBoardPosts.remove(id);
  };
};
