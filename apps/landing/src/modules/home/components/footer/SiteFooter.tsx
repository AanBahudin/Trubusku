import { Wrapper } from '@/shared/components'
import { footerContent } from '../../data/footer'
import { FooterNewsletter } from './FooterNewsletter'
import { FooterBrand } from './FooterBrand'
import { FooterColumn } from './FooterColumn'
import { FooterLinkList } from './FooterLinkList'
import { FooterContactList } from './FooterContactList'
import { FooterSocials } from './FooterSocials'
import { FooterBottomBar } from './FooterBottomBar'

export const SiteFooter = () => (
  <footer className='w-full bg-primary-900 text-white'>
    <Wrapper className='flex flex-col gap-12 py-16 lg:py-20'>
      <FooterNewsletter content={footerContent.newsletter} />

      <div className='grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1fr] lg:gap-12'>
        <FooterBrand brand={footerContent.brand} />

        <FooterColumn title={footerContent.links.title}>
          <FooterLinkList items={footerContent.links.items} />
        </FooterColumn>

        <FooterColumn title={footerContent.contact.title}>
          <FooterContactList
            phone={footerContent.contact.phone}
            whatsapp={footerContent.contact.whatsapp}
          />
        </FooterColumn>

        <FooterColumn title={footerContent.social.title}>
          <FooterSocials items={footerContent.social.items} />
        </FooterColumn>
      </div>

      <FooterBottomBar
        left={footerContent.bottom.left}
        right={footerContent.bottom.right}
      />
    </Wrapper>
  </footer>
)