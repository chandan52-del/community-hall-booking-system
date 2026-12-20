import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

const localEnvPath = path.resolve(__dirname, '../../.env');
if (fs.existsSync(localEnvPath)) {
  dotenv.config({ path: localEnvPath });
} else {
  dotenv.config();
}

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl || databaseUrl.trim() === '') {
  console.error('❌ Error: DATABASE_URL is missing.');
  process.exit(1);
}

const prisma = new PrismaClient({
  datasources: { db: { url: databaseUrl } },
});

interface NewHallSeed {
  id: string;
  name: string;
  tagline: string;
  address: string;
  area: string;
  pincode: string;
  description: string;
  notes: string;
  images: { url: string; isPrimary: boolean; order: number }[];
}

/**
 * 15 real Bengaluru community and convention halls.
 * All new records start with isActive = false and isFeatured = false until
 * an administrator verifies capacities, pricing, and booking authority.
 * Unknown numeric fields are stored as 0 and flagged in notes.
 */
export const NEW_BENGALURU_HALLS: NewHallSeed[] = [
  {
    id: 'bbmp-samudaya-bhavana-srinagar',
    name: 'BBMP Samudaya Bhavana — Kalidasa Circle',
    tagline: 'Public community hall near Kalidasa Circle, Srinagar',
    address: '1st Main Road, Kalidasa Layout, Srinagar',
    area: 'Srinagar',
    pincode: '560050',
    description: 'Public BBMP Samudaya Bhavana located near Kalidasa Circle in Srinagar, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/bbmp-srinagar.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'dr-br-ambedkar-samudaya-bhavan-sagayapuram',
    name: 'Dr. B.R. Ambedkar Samudaya Bhavan — Sagayapuram',
    tagline: 'Public community hall in Sagayapuram, East Bengaluru',
    address: 'Sagayapuram (exact street address pending verification)',
    area: 'Sagayapuram',
    pincode: '560084',
    description: 'Public community hall serving Sagayapuram in East Bengaluru. Exact street address, capacity, pricing, and authorization are pending administrator verification.',
    notes: 'Unverified address, capacity, and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/ambedkar-sagayapuram.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'gowthampura-community-hall',
    name: 'Gowthampura Community Hall',
    tagline: 'Neighbourhood community hall in Jogupalya',
    address: 'Artillery Road, Gun Troops Officers Colony, Gowthamapuram, Jogupalya',
    area: 'Jogupalya',
    pincode: '560008',
    description: 'Community hall located on Artillery Road in Gowthamapuram, Jogupalya, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/gowthampura-hall.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'bbmp-community-hall-padmanabhanagara',
    name: 'BBMP Community Hall — Padmanabhanagara',
    tagline: 'Public civic community hall in Padmanabhanagara',
    address: 'Near Devegowda Petrol Bunk, Padmanabhanagara',
    area: 'Padmanabhanagara',
    pincode: '560070',
    description: 'BBMP public community hall in Padmanabhanagara, South Bengaluru. Exact street number, capacity, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/bbmp-padmanabhanagara.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'community-hall-and-library-rajajinagar',
    name: 'Community Hall and Library — Rajajinagar',
    tagline: 'Public community and library facility in Rajajinagar',
    address: '2, 72nd Cross Road, 5th Block, Rajajinagar Industrial Town, Rajajinagar',
    area: 'Rajajinagar',
    pincode: '560010',
    description: 'Public community facility and City Central Library branch in 5th Block, Rajajinagar, Bengaluru. Hall booking availability, capacity, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/rajajinagar-hall.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'field-marshal-cariappa-convention-centre',
    name: 'Field Marshal K. M. Cariappa Convention Centre',
    tagline: 'Convention centre at Kodava Samaja, Vasanth Nagar',
    address: 'Kodava Samaja Bengaluru, No. 7, 1st Main Road, Vasanth Nagar',
    area: 'Vasanth Nagar',
    pincode: '560001',
    description: 'Convention centre situated on the Kodava Samaja Bengaluru campus in Vasanth Nagar. Capacity and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Official photo from kodavasamajabangalore.org.',
    images: [
      { url: 'https://kodavasamajabangalore.org/api/media/file/WhatsApp%20Image%202026-06-09%20at%2017.23.32.webp', isPrimary: true, order: 0 },
    ],
  },
  {
    id: 'general-thimayya-community-hall',
    name: 'General K. S. Thimayya Community Hall',
    tagline: 'Community hall at Kodava Samaja, Vasanth Nagar',
    address: 'Kodava Samaja Bengaluru, No. 7, 1st Main Road, Vasanth Nagar',
    area: 'Vasanth Nagar',
    pincode: '560001',
    description: 'Community hall located within the Kodava Samaja Bengaluru premises in Vasanth Nagar. Capacity and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Official photo from kodavasamajabangalore.org.',
    images: [
      { url: 'https://kodavasamajabangalore.org/api/media/file/2024_RENO_18.webp', isPrimary: true, order: 0 },
    ],
  },
  {
    id: 'ndk-kalyana-mandira',
    name: 'NDK Kalyana Mandira',
    tagline: 'Traditional kalyana mandira in Indiranagar',
    address: 'No. 7G, 13th Main Road, off 100 Feet Road, HAL 2nd Stage, Indiranagar',
    area: 'Indiranagar',
    pincode: '560038',
    description: 'Kalyana mandira located in HAL 2nd Stage, Indiranagar, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Official photo from ndkkalyanamandira.in.',
    images: [
      { url: 'https://ndkkalyanamandira.in/images/jumboimage.jpg', isPrimary: true, order: 0 },
    ],
  },
  {
    id: 'avaana-convention-center',
    name: 'Avaana Convention Center',
    tagline: 'Convention venue in Bellandur, South-East Bengaluru',
    address: 'Meenakshi Enclave, Ibbaluru, Bellandur',
    area: 'Bellandur',
    pincode: '560102',
    description: 'Convention centre located at Ibbaluru, Bellandur, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Official photo from avaanaconvention.com.',
    images: [
      { url: 'https://avaanaconvention.com/images/first.jpg', isPrimary: true, order: 0 },
    ],
  },
  {
    id: 'whitefield-convention-centre',
    name: 'Whitefield Convention Centre',
    tagline: 'Convention venue on ITPL Main Road, Whitefield',
    address: 'No. 120, ITPL Main Road, Vydehi Circle, EPIP Zone, Whitefield',
    area: 'Whitefield',
    pincode: '560066',
    description: 'Convention centre located near Vydehi Circle in EPIP Zone, Whitefield, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/whitefield-cc.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'lotus-convention-centre',
    name: 'Lotus Convention Centre',
    tagline: 'Convention centre in Ramamurthy Nagar Extension',
    address: 'T.C. Palya Main Road, near Raghavendra Circle, Ramamurthy Nagar Extension',
    area: 'Ramamurthy Nagar',
    pincode: '560016',
    description: 'Convention centre on T.C. Palya Main Road, Ramamurthy Nagar Extension, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/lotus-cc.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'kingdom-convention-centre',
    name: 'Kingdom Convention Centre',
    tagline: 'Convention venue on Thanisandra Main Road',
    address: 'Thanisandra Main Road, near Elements Mall, Ashwath Nagar, HBR Layout',
    area: 'Thanisandra',
    pincode: '560077',
    description: 'Convention centre located on Thanisandra Main Road near Elements Mall, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/kingdom-cc.webp', isPrimary: true, order: 0 }],
  },
  {
    id: 'shubh-convention',
    name: 'Shubh Convention',
    tagline: 'Convention venue in JP Nagar 7th Phase',
    address: '#46, 6th Main, Kothnur Main Road, Opposite Brigade Millennium, Puttenahalli, JP Nagar 7th Phase',
    area: 'JP Nagar',
    pincode: '560078',
    description: 'Convention venue located opposite Brigade Millennium in Puttenahalli, JP Nagar 7th Phase, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Official photo from shubhvenues.com.',
    images: [
      { url: 'https://shubhvenues.com/wp-content/uploads/2026/05/shubh-venues-1024x572.webp', isPrimary: true, order: 0 },
    ],
  },
  {
    id: 'maruthi-convention-centre',
    name: 'Maruthi Convention Centre',
    tagline: 'Convention centre in Gandhi Bazaar, Basavanagudi',
    address: 'No. 2, Gandhi Bazaar Main Road, near Tagore Circle, Basavanagudi',
    area: 'Basavanagudi',
    pincode: '560004',
    description: 'Convention centre located on Gandhi Bazaar Main Road near Tagore Circle, Basavanagudi, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Official photo from mcc-gandhibazar.com.',
    images: [
      { url: 'https://mcc-gandhibazar.com/images/hall-wide.webp', isPrimary: true, order: 0 },
    ],
  },
  {
    id: 'cutchi-memon-jamath-khana',
    name: 'Cutchi Memon Jamath Khana',
    tagline: 'Community hall on Kamaraj Road, Sivanchetti Gardens',
    address: '274, Kamaraj Road, near Kendriya Vidyalaya, Sivanchetti Gardens',
    area: 'Sivanchetti Gardens',
    pincode: '560042',
    description: 'Hajee Saleh Mohammed Ahmed Sait Cutchi Memon Jamath Khana on Kamaraj Road, Sivanchetti Gardens, Bengaluru. Capacity, amenities, and tariff are pending administrator verification.',
    notes: 'Unverified capacity and tariff — pending administrator verification. Illustrative image — actual venue photograph unavailable.',
    images: [{ url: '/images/halls/cutchi-memon.webp', isPrimary: true, order: 0 }],
  },
];

async function seedNewHalls() {
  console.log('[Seed-15] Upserting 15 real Bengaluru halls (preserving existing 5 demo halls)...');

  for (const h of NEW_BENGALURU_HALLS) {
    await prisma.hall.upsert({
      where: { id: h.id },
      update: {
        name: h.name,
        tagline: h.tagline,
        address: h.address,
        area: h.area,
        city: 'Bengaluru',
        pincode: h.pincode,
        description: h.description,
        notes: h.notes,
      },
      create: {
        id: h.id,
        name: h.name,
        tagline: h.tagline,
        address: h.address,
        area: h.area,
        city: 'Bengaluru',
        pincode: h.pincode,
        description: h.description,
        seatedCapacity: 0,
        floatingCapacity: 0,
        diningCapacity: 0,
        baseRatePerDay: 0,
        hourlyRate: null,
        cleaningFee: 0,
        depositRequired: 0,
        currency: 'INR',
        notes: h.notes,
        isActive: false,
        isFeatured: false,
      },
    });

    if (h.images.length > 0) {
      const existingImgs = await prisma.hallImage.count({ where: { hallId: h.id } });
      if (existingImgs === 0) {
        await prisma.hallImage.createMany({
          data: h.images.map((img) => ({
            hallId: h.id,
            imageUrl: img.url,
            isPrimary: img.isPrimary,
            sortOrder: img.order,
          })),
        });
      }
    }
  }

  const total = await prisma.hall.count();
  const active = await prisma.hall.count({ where: { isActive: true } });
  const inactive = await prisma.hall.count({ where: { isActive: false } });
  console.log(`[Seed-15] Done. Total halls: ${total} (active: ${active}, inactive/unverified: ${inactive})`);
}

seedNewHalls()
  .catch((err) => {
    console.error('[Seed-15] Failed:', err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
