import {
  FacebookLegacyIcon,
  XLegacyIcon,
  WhatsappLegacyIcon,
  EmailLegacyIcon,
} from 'react-share';
import type { PropertyData } from '@/types/property';

const ShareButtons = ({ property }: { property: PropertyData }) => {
  const shareUrl = `${process.env.SITE_URL}/properties/${property._id}`;
  const hashtag = `${property.type.replace(/\s+/g, '')}ForRent`;

  const url = encodeURIComponent(shareUrl);
  const name = encodeURIComponent(property.name);
  const emailBody = encodeURIComponent(
    `Check out this property: ${property.name} ${shareUrl}`,
  );

  // Plain links rather than popup windows, which browsers often block
  const links = [
    {
      label: 'Share on Facebook',
      href: `https://www.facebook.com/sharer/sharer.php?u=${url}&hashtag=${encodeURIComponent(`#${hashtag}`)}`,
      Icon: FacebookLegacyIcon,
    },
    {
      label: 'Share on X',
      href: `https://x.com/intent/post?url=${url}&text=${name}&hashtags=${encodeURIComponent(hashtag)}`,
      Icon: XLegacyIcon,
    },
    {
      label: 'Share on WhatsApp',
      href: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${property.name}::${shareUrl}`)}`,
      Icon: WhatsappLegacyIcon,
    },
  ];

  return (
    <>
      <h3 className='text-xl font-bold text-center pt-2'>
        Share this property
      </h3>
      <div className='flex gap-3 justify-center pb-5'>
        {links.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target='_blank'
            rel='noopener noreferrer'
            aria-label={label}
          >
            <Icon size={40} round={true} />
          </a>
        ))}
        <a
          href={`mailto:?subject=${name}&body=${emailBody}`}
          aria-label='Share by email'
        >
          <EmailLegacyIcon size={40} round={true} />
        </a>
      </div>
    </>
  );
};

export default ShareButtons;
