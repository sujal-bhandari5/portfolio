import certificate1 from '../assets/certificates/Certificate1.jpg'

export type Certificate = {
  title: string
  issuer: string
  duration: string
  period: string
  issuedOn: string
  certificateNo: string
  verifyUrl: string
  image: string
}

export const certificates: Certificate[] = [
  {
    title: 'Web Development with React',
    issuer: 'Broadway Infosys',
    duration: '30 Hours',
    period: '30th Jun, 2026 – 26th Jul, 2026',
    issuedOn: '3rd Aug, 2026',
    certificateNo: 'B78871000',
    verifyUrl: 'https://broadwayinfosys.com/certificate-verification-response',
    image: certificate1,
  },
]