/**
 * Arif Ebcim'in kendi görselleri (arifebcim.my.canva.site ve Instagram reels kapakları).
 * Bir görseli değiştirmek için aynı adla src/assets altındaki dosyanın üzerine kaydedin.
 */
import type { ImageMetadata } from 'astro';
import portrait from '../assets/arif-ebcim.jpg';
import standing from '../assets/photos/arif-ayakta.jpg';
import seated from '../assets/photos/arif-oturan.jpg';
import onlineSession from '../assets/photos/online-seans.jpg';
import subconscious from '../assets/photos/bilincalti.jpg';
import coverEvlilik from '../assets/sets/evlilik.jpg';
import coverYuva from '../assets/sets/mutlu-yuva.jpg';
import coverBolluk from '../assets/sets/bolluk-bereket.jpg';
import coverKutsal from '../assets/sets/kutsal-bilgelik.jpg';
import reel1 from '../assets/reels/DXurh2VjZvV.jpg';
import reel2 from '../assets/reels/DWv5a0lDcJE.jpg';
import reel3 from '../assets/reels/DgGJKt7AT1u.jpg';
import reel4 from '../assets/reels/DgHRD0EIWcT.jpg';
import reel5 from '../assets/reels/DgFx1w9oifP.jpg';

export const PHOTOS = {
  portrait: { src: portrait, alt: 'Manevi danışman Arif Ebcim portresi' },
  standing: { src: standing, alt: 'Arif Ebcim, beyaz gömlekle ofiste' },
  seated: { src: seated, alt: 'Arif Ebcim, görüşme odasında oturuyor' },
  onlineSession: { src: onlineSession, alt: 'Arif Ebcim bilgisayar başında online görüntülü seans yaparken' },
  subconscious: { src: subconscious, alt: 'Bilinç ve bilinçaltını temsil eden iki yüz illüstrasyonu' },
};

export const SET_COVERS: Record<string, { src: ImageMetadata; alt: string }> = {
  evlilik: { src: coverEvlilik, alt: 'Evliliğin önündeki manevi engelleri kaldır seti kapağı' },
  'mutlu-yuva': { src: coverYuva, alt: 'Mutlu bir yuva, huzurlu bir yaşam dönüşüm seti kapağı' },
  'bolluk-bereket': { src: coverBolluk, alt: 'Para, bolluk, bereketin görünmez engellerini kaldır seti kapağı' },
  'kutsal-bilgelik': { src: coverKutsal, alt: 'Kutsal Bilgelik içsel dönüşüm seti kapağı — 40 ses kaydı, 19 bölüm' },
};

export const REEL_COVERS: Record<string, ImageMetadata> = {
  DXurh2VjZvV: reel1,
  DWv5a0lDcJE: reel2,
  DgGJKt7AT1u: reel3,
  DgHRD0EIWcT: reel4,
  DgFx1w9oifP: reel5,
};
