// Frontend type definitions for domain models.
// These mirror backend shapes but are defined locally since backend.d.ts
// is empty until `pnpm bindgen` runs against a deployed canister.

import type { ExternalBlob } from "../backend";

export interface ArtistLink {
  name: string;
  url: string;
}

export interface SocialLink {
  name: string;
  url: string;
}

export interface Zine {
  title: string;
  description: string;
  coverImage: ExternalBlob;
  pageImages: ExternalBlob[];
  attachments: ExternalBlob[];
  artistLinks: ArtistLink[];
  socialLinks: SocialLink[];
}

export interface CommunityPostRecord {
  url: string;
  createdAt: bigint;
  platform: string;
  caption: string;
  mediaUrl?: string;
}

/** Describes all backend actor methods used by the frontend. */
export interface BackendActor {
  listZines(): Promise<Array<[string, Zine]>>;
  getZine(id: string): Promise<Zine | null>;
  getAllSocialLinks(): Promise<SocialLink[]>;
  getAboutPage(): Promise<string>;
  isCallerAdmin(): Promise<boolean>;
  createZine(
    title: string,
    description: string,
    coverImage: ExternalBlob,
    pageImages: ExternalBlob[],
    attachments: ExternalBlob[],
    artistLinks: ArtistLink[],
    socialLinks: SocialLink[],
  ): Promise<string>;
  deleteZine(id: string): Promise<void>;
  addSocialLink(name: string, url: string): Promise<void>;
  deleteSocialLink(name: string): Promise<void>;
  updateAboutPage(text: string): Promise<void>;
  listCommunityPosts(): Promise<Array<[string, CommunityPostRecord]>>;
  addCommunityPost(
    platform: string,
    url: string,
    caption: string,
    mediaUrl: string,
  ): Promise<string>;
  deleteCommunityPost(id: string): Promise<void>;
}
