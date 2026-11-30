import type { Lesson } from '../../../shared/core'
import { STEPS as FACE_STEPS } from './data'

export const FACE: Lesson = {
  id: 'face',
  hash: 'presentasi',
  engine: 'face',
  title: 'My Face and My Body',
  desc: 'Bagian tubuh, has dan have, jumlah benda',
  goals: [
    'Mengenal dan membedakan bagian tubuh dalam bahasa Inggris',
    'Memahami penggunaan has dan have',
    'Memahami jumlah benda secara sederhana, misalnya I have two eyes',
    'Menguasai kosakata bab ini',
  ],
  chips: ['face', 'body', 'have', 'has', 'eyes', 'teeth', 'see', 'hear', 'smell', 'eat', 'speak', 'walk', 'run', 'hurt'],
  chipsLabel: 'Kosakata',
  scenes: [
    {
      title: 'Hello',
      notes: { skrip: 'Lambaikan tangan, sebut "Hello! I am ..." lalu beri giliran anak memperkenalkan diri.', pemantik: 'Siapa namamu? Bisa bilang "I am ..."?', kesalahan: 'Anak hanya menyebut nama. Contohkan lagi kalimat lengkapnya pelan-pelan.', aktivitas: 'Bergiliran memperkenalkan diri sambil melambai.' },
    },
    {
      title: 'Face',
      chips: ['head', 'eye', 'ear', 'nose', 'mouth', 'hair', 'cheek'],
      notes: { skrip: 'Tunjuk bagian wajahmu sendiri: "This is my ...". Anak menunjuk dan mengulang.', pemantik: 'Bisa tunjuk hidung Mia? Hidungmu di mana?', kesalahan: 'Tertukar mulut dan hidung. Dekatkan jari ke bagian itu sambil mengucapkannya.', aktivitas: 'Simon says: Touch your nose!' },
    },
    {
      title: 'Body',
      chips: ['hand', 'finger', 'arm', 'shoulder', 'stomach', 'leg', 'foot', 'toe'],
      notes: { skrip: 'Sentuh tubuhmu sendiri sambil berkata "This is my ...". Minta anak menirukan.', pemantik: 'Apa bedanya hand dan finger? Foot dan toe?', kesalahan: 'Leg dan foot sering tertukar. Tunjuk paha-betis untuk leg, telapak untuk foot.', aktivitas: 'Simon says: Touch your shoulder! Touch your toe!' },
    },
    {
      title: 'Have / Has',
      notes: { skrip: 'Ucapkan "I have ...", lalu "She has ...". Kelompokkan kata ganti: I, you, we, they memakai have; he, she, it memakai has.', pemantik: 'Kalau kita bicara tentang Mia, pakai have atau has?', kesalahan: '"She have long hair." Ingatkan: she, he, it selalu pasangannya has.', aktivitas: 'Anak berdiri bila kata ganti memakai have, duduk bila memakai has.' },
    },
    {
      title: 'Quantity',
      notes: { skrip: 'Tunjuk benda lalu hitung bersama: "one, two". Tunjuk huruf s yang muncul pada benda lebih dari satu.', pemantik: 'Mana yang jumlahnya satu, mana yang dua?', kesalahan: '"two foot" atau "two tooths". Foot jadi feet dan tooth jadi teeth, tidak memakai s.', aktivitas: 'Hitung mata, telinga, tangan, dan kaki di depan cermin.' },
    },
    {
      title: 'More words',
      chips: ['see', 'hear', 'smell', 'eat', 'speak', 'walk', 'run', 'hurt'],
      notes: { skrip: 'Peragakan tiap kata: see (menunjuk mata), hear (tangan di telinga), run (berlari di tempat).', pemantik: 'Kita melihat dengan apa? Kita mendengar dengan apa?', kesalahan: 'Walk dan run tertukar. Peragakan dengan kecepatan berbeda.', aktivitas: 'Permainan gerak: guru menyebut kata, anak memperagakan.' },
    },
  ],
  doneTitle: 'Great job!',
  thumb: 'face',
  steps: FACE_STEPS,
}
