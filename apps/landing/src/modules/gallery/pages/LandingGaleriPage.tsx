import { TitlePage, Wrapper } from '@/shared/components'
import aboutImg from '@/assets/images/House.jpeg'
import PhotoGallery from '../components/PhotoGallery'

const LandingGaleriPage = () => {

  type Photo = {
    src: string
    alt: string
    caption?: string
  }

  const photos: Photo[] = [
    { src: aboutImg, alt: 'Pemandangan pantai', caption: 'Pantai Pulau Lima' },
    { src: aboutImg, alt: 'Kegiatan kantor', caption: 'Rapat tim MIS' },
  ]

  return (
    <section>
      <TitlePage />
      <Wrapper>
        <PhotoGallery photos={photos} />
      </Wrapper>
    </section>
  )
}

export default LandingGaleriPage