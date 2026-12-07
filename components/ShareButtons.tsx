import {
  FacebookShareButton,
  XShareButton,
  WhatsappShareButton,
  EmailShareButton,
  FacebookLegacyIcon,
  XLegacyIcon,
  WhatsappLegacyIcon,
  EmailLegacyIcon,
} from 'react-share';
import type { PropertyData } from '@/types/property';

const ShareButtons = ({ property }: { property: PropertyData }) => {
  const shareUrl = `${process.env.NEXT_PUBLIC_DOMAIN}/properties/${property._id}`;

  return (
    <>
      <h3 className='text-xl font-bold text-center pt-2'>
        Share this property
      </h3>
      <div className='flex gap-3 justify-center pb-5'>
        <FacebookShareButton
          url={shareUrl}
          hashtag={`#${property.type.replace(/\s+/g, '')}ForRent`}
        >
          <FacebookLegacyIcon size={40} round={true} />
        </FacebookShareButton>
        <XShareButton
          url={shareUrl}
          text={`${property.name}`}
          hashtags={[`${property.type.replace(/\s+/g, '')}ForRent`]}
        >
          <XLegacyIcon size={40} round={true} />
        </XShareButton>
        <WhatsappShareButton
          url={shareUrl}
          message={`${property.name}`}
          separator='::'
        >
          <WhatsappLegacyIcon size={40} round={true} />
        </WhatsappShareButton>
        <EmailShareButton
          url={shareUrl}
          subject={`${property.name}`}
          body={`Check out this property: ${property.name}`}
        >
          <EmailLegacyIcon size={40} round={true} />
        </EmailShareButton>
      </div>
    </>
  );
};

export default ShareButtons;
