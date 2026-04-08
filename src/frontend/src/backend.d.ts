import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CommunityPost {
    url: string;
    createdAt: bigint;
    platform: string;
    mediaUrl: string;
    caption: string;
}
export interface ArtistLink {
    url: string;
    name: string;
}
export interface Zine {
    title: string;
    socialLinks: Array<SocialLink>;
    createdAt: bigint;
    description: string;
    coverImage: string;
    artistLinks: Array<ArtistLink>;
    pageImages: Array<string>;
    attachments: Array<string>;
}
export interface IssueBoardPost {
    createdAt: bigint;
    fileUrls: Array<string>;
    socialHandle: string;
    message: string;
    mediaUrls: Array<string>;
}
export interface UserProfile {
    name: string;
}
export interface SocialLink {
    url: string;
    name: string;
}
export interface backendInterface {
    addAdmin(user: Principal): Promise<void>;
    addCommunityPost(platform: string, url: string, caption: string, mediaUrl: string): Promise<string>;
    addIssueBoardPost(socialHandle: string, message: string, mediaUrls: Array<string>, fileUrls: Array<string>): Promise<string>;
    addSocialLink(name: string, url: string): Promise<SocialLink>;
    createZine(title: string, description: string, coverImage: string, pageImages: Array<string>, attachments: Array<string>, artistLinks: Array<ArtistLink>, socialLinks: Array<SocialLink>): Promise<string>;
    deleteCommunityPost(id: string): Promise<void>;
    deleteIssueBoardPost(id: string): Promise<void>;
    deleteSocialLink(name: string): Promise<void>;
    deleteZine(id: string): Promise<void>;
    getAboutPage(): Promise<string>;
    getAllSocialLinks(): Promise<Array<SocialLink>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    getZine(id: string): Promise<Zine | null>;
    isCallerAdmin(): Promise<boolean>;
    listCommunityPosts(): Promise<Array<[string, CommunityPost]>>;
    listIssueBoardPosts(): Promise<Array<[string, IssueBoardPost]>>;
    listZines(): Promise<Array<[string, Zine]>>;
    removeAdmin(user: Principal): Promise<void>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    updateAboutPage(text: string): Promise<string>;
    updateZine(id: string, zine: Zine): Promise<void>;
}
