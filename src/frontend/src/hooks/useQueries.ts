import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ExternalBlob } from "../backend";
import type { ArtistLink, SocialLink, Zine } from "../types";
import { useActor } from "./useActor";

// Extended CommunityPost with guaranteed mediaUrl field
export interface CommunityPost {
  url: string;
  createdAt: bigint;
  platform: string;
  caption: string;
  mediaUrl: string;
}

// IssueBoardPost — matches backend addIssueBoardPost / listIssueBoardPosts
export interface IssueBoardPost {
  socialHandle: string;
  message: string;
  mediaUrls: string[];
  fileUrls: string[];
  createdAt: bigint;
}

export function useListZines() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, Zine]>>({
    queryKey: ["zines"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listZines();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetZine(id: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Zine | null>({
    queryKey: ["zine", id],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getZine(id);
    },
    enabled: !!actor && !isFetching && !!id,
  });
}

export function useGetAllSocialLinks() {
  const { actor, isFetching } = useActor();
  return useQuery<SocialLink[]>({
    queryKey: ["socialLinks"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllSocialLinks();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetAboutPage() {
  const { actor, isFetching } = useActor();
  return useQuery<string>({
    queryKey: ["aboutPage"],
    queryFn: async () => {
      if (!actor) return "";
      return actor.getAboutPage();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateZine() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      title: string;
      description: string;
      coverImage: ExternalBlob;
      pageImages: ExternalBlob[];
      attachments: ExternalBlob[];
      artistLinks: ArtistLink[];
      socialLinks: SocialLink[];
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createZine(
        data.title,
        data.description,
        data.coverImage,
        data.pageImages,
        data.attachments,
        data.artistLinks,
        data.socialLinks,
      );
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["zines"] }),
  });
}

export function useDeleteZine() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteZine(id);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["zines"] }),
  });
}

export function useAddSocialLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ name, url }: { name: string; url: string }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addSocialLink(name, url);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["socialLinks"] }),
  });
}

export function useDeleteSocialLink() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.deleteSocialLink(name);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["socialLinks"] }),
  });
}

export function useUpdateAboutPage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (text: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateAboutPage(text);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["aboutPage"] }),
  });
}

export function useListCommunityPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, CommunityPost]>>({
    queryKey: ["communityPosts"],
    queryFn: async () => {
      if (!actor) return [];
      const posts = await actor.listCommunityPosts();
      return posts.map(
        ([id, post]) =>
          [id, { mediaUrl: "", ...post }] as [string, CommunityPost],
      );
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useAddCommunityPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      platform,
      url,
      caption,
      mediaUrl,
    }: {
      platform: string;
      url: string;
      caption: string;
      mediaUrl: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addCommunityPost(platform, url, caption, mediaUrl);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["communityPosts"] }),
  });
}

export function useDeleteCommunityPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const actorAny = actor as any;
      if (typeof actorAny.deleteCommunityPost === "function") {
        await actorAny.deleteCommunityPost(id);
      }
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["communityPosts"] }),
  });
}

// ── Issue Board hooks ─────────────────────────────────────────────────────────

export function useListIssueBoardPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[string, IssueBoardPost]>>({
    queryKey: ["issueBoardPosts"],
    queryFn: async () => {
      if (!actor) return [];
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const result = await (actor as any).listIssueBoardPosts();
      return (result as Array<[string, IssueBoardPost]>).map(([id, post]) => [
        id,
        {
          socialHandle: post.socialHandle ?? "",
          message: post.message ?? "",
          mediaUrls: post.mediaUrls ?? [],
          fileUrls: post.fileUrls ?? [],
          createdAt: post.createdAt,
        },
      ]);
    },
    enabled: !!actor && !isFetching,
    refetchInterval: 15000,
  });
}

export function useAddIssueBoardPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      socialHandle: string;
      message: string;
      mediaUrls: string[];
      fileUrls: string[];
    }) => {
      if (!actor) throw new Error("Not connected");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      return (actor as any).addIssueBoardPost(
        data.socialHandle,
        data.message,
        data.mediaUrls,
        data.fileUrls,
      );
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["issueBoardPosts"] }),
  });
}

export function useDeleteIssueBoardPost() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("Not connected");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      await (actor as any).deleteIssueBoardPost(id);
    },
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["issueBoardPosts"] }),
  });
}
