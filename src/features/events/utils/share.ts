import { Linking, Share } from 'react-native';

export type ShareChannel = 'facebook' | 'linkedin' | 'whatsapp';

export type ShareContent = {
  title: string;
  url: string;
};

function composeShareMessage({ title, url }: ShareContent) {
  return `${title}\n${url}`;
}

const shareUrlBuilders: Record<ShareChannel, (content: ShareContent) => string> = {
  facebook: ({ url }) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  linkedin: ({ url }) =>
    `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  whatsapp: (content) => `whatsapp://send?text=${encodeURIComponent(composeShareMessage(content))}`,
};

export function buildShareUrl(channel: ShareChannel, content: ShareContent) {
  return shareUrlBuilders[channel](content);
}

export async function shareToChannel(channel: ShareChannel, content: ShareContent) {
  try {
    await Linking.openURL(buildShareUrl(channel, content));
  } catch {
    await Share.share({ message: composeShareMessage(content) });
  }
}
