import Map "mo:core/Map";
import Text "mo:core/Text";
import Int "mo:core/Int";
import Principal "mo:core/Principal";

module Migration {
  // ── Old inline types (from previous version) ──────────────────────────────

  type OldUserRole = { #admin; #guest; #user };

  type OldAccessControlState = {
    var adminAssigned : Bool;
    userRoles : Map.Map<Principal, OldUserRole>;
  };

  type OldArtistLink = { name : Text; url : Text };
  type OldSocialLink = { name : Text; url : Text };

  // ExternalBlob was Blob in the old version
  type OldZine = {
    title : Text;
    description : Text;
    coverImage : Blob;
    pageImages : [Blob];
    attachments : [Blob];
    artistLinks : [OldArtistLink];
    socialLinks : [OldSocialLink];
    createdAt : Int;
  };

  type OldCommunityPost = {
    platform : Text;
    url : Text;
    caption : Text;
    mediaUrl : Text;
    createdAt : Int;
  };

  type OldUserProfile = { name : Text };

  // ── New inline types (matching current main.mo) ────────────────────────────

  type NewArtistLink = { name : Text; url : Text };
  type NewSocialLink = { name : Text; url : Text };

  type NewZine = {
    title : Text;
    description : Text;
    coverImage : Text;
    pageImages : [Text];
    attachments : [Text];
    artistLinks : [NewArtistLink];
    socialLinks : [NewSocialLink];
    createdAt : Int;
  };

  // ── Migration function ─────────────────────────────────────────────────────

  public func run(
    old : {
      aboutPage : Text;
      accessControlState : OldAccessControlState; // explicitly consumed to discard
      communityPosts : Map.Map<Text, OldCommunityPost>;
      var idCounter : Nat;
      socialLinks : Map.Map<Text, OldSocialLink>;
      userProfiles : Map.Map<Principal, OldUserProfile>;
      zines : Map.Map<Text, OldZine>;
    }
  ) : {
    aboutPage : Text;
    communityPosts : Map.Map<Text, OldCommunityPost>;
    var idCounter : Nat;
    socialLinks : Map.Map<Text, NewSocialLink>;
    userProfiles : Map.Map<Principal, OldUserProfile>;
    zines : Map.Map<Text, NewZine>;
  } {
    // Migrate zines: convert Blob fields to empty Text (blobs are no longer retrievable after storage removal)
    let newZines = old.zines.map<Text, OldZine, NewZine>(
      func(_id, z) {
        {
          title = z.title;
          description = z.description;
          coverImage = "";
          pageImages = [];
          attachments = [];
          artistLinks = z.artistLinks;
          socialLinks = z.socialLinks;
          createdAt = z.createdAt;
        };
      }
    );

    {
      aboutPage = old.aboutPage;
      communityPosts = old.communityPosts;
      var idCounter = old.idCounter;
      socialLinks = old.socialLinks;
      userProfiles = old.userProfiles;
      zines = newZines;
    };
  };
};
