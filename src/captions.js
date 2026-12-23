import {t} from './i18n.js'

// Caption of the 3D sample, shared by the live model and its static fallback image.
const special={
 Br:t('Liquid bromine and an illustration of its vapor in a sealed vial.','Brom cair dan ilustrasi uapnya dalam vial tertutup.'),
 C:t('Carbon as layered graphite.','Karbon dalam bentuk grafit berlapis.'),
 Bi:t('Bismuth crystal. The rainbow colors come from a thin oxide layer.','Kristal bismut. Warna pelangi berasal dari lapisan oksida tipis.'),
 S:t('Yellow sulfur crystals.','Kristal belerang kuning.'),
 P:t('Illustration of the red phosphorus allotrope.','Ilustrasi alotrop fosfor merah.'),
 Se:t('Illustration of the gray selenium allotrope.','Ilustrasi alotrop selenium kelabu.'),
 Hg:t('Droplets of liquid mercury reflecting the light.','Tetesan raksa cair yang memantulkan cahaya.'),
 I:t('Solid iodine crystals.','Kristal iodin padat.'),
}
/** No representative bulk sample exists, so the model is an abstract point cloud. */
export const isAbstract=({phase,z,symbol})=>phase==='unknown'||z>=99||symbol==='At'||symbol==='Fr'
export function captionOf(e){
 if(isAbstract(e))return t('Abstract illustration. It does not show what a sample or the atom looks like.','Ilustrasi abstrak. Tidak mewakili rupa sampel atau struktur atom.')
 if(special[e.symbol])return special[e.symbol]
 if(e.phase==='gas'){
  const mono=e.category==='noble', formula=e.symbol+(mono?'':'₂')
  return t(`${formula} gas in a vial. The color and size of the ${mono?'atoms':'molecules'} are illustrative.`,
   `Gas ${formula} dalam vial. Warna dan ukuran ${mono?'atom':'molekul'} bersifat ilustratif.`)
 }
 return t('Illustration of a solid sample. Texture and size are not to scale.','Ilustrasi sampel padat. Tekstur dan ukuran tidak berskala.')
}
