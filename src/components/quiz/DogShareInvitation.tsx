import Link from "next/link";

import { DOG_RESULT_TYPE_IDS, type DogResultTypeId } from "@/data/quizzes/dog/definition";
import type { Locale } from "@/lib/locale";

// Public breed descriptions are independent of the sender's answers and result variation.
const TRAITS: Record<DogResultTypeId, Record<Locale, string>> = {
  shiba: {
    ja: "散歩道には、ちょっとこだわりあり。自分の「好き」をちゃんと伝えられるタイプ。",
    en: "A Shiba has a favorite walking route and isn’t shy about letting you know it.",
  },
  golden: {
    ja: "初対面でも、しっぽは全開。輪に入りそびれた人の隣に、すっと座れるタイプ。",
    en: "All tail wags from the first hello. A Golden spots the person on the sidelines and makes room for them.",
  },
  chihuahua: {
    ja: "毛布の中でも、耳はぴん。いつもと違う声に気づいて、そっと寄り添うタイプ。",
    en: "Even under a blanket, those ears are listening. A Chihuahua hears a change in someone’s voice and scoots closer.",
  },
  beagle: {
    ja: "一枚の葉っぱで、散歩が大冒険に。いつもの道でも面白いものを見つけるタイプ。",
    en: "One curious leaf can turn a routine walk into an expedition. A Beagle always finds something worth a detour.",
  },
  collie: {
    ja: "ボールを配って、初参加の子もスタメンに。みんなの出番を作るのが得意なタイプ。",
    en: "A ball for everyone, even the newcomer. A Border Collie makes sure the whole team gets to play.",
  },
  papillon: {
    ja: "ひとりでも笑ってくれたら、もう一芸。ちょっとおどけて場をほぐせるタイプ。",
    en: "One smile is enough to earn an encore. A Papillon can break the ice by being a little silly.",
  },
  shihtzu: {
    ja: "隣に座ると、時間までのんびり。話の続きを急かさずに待てるタイプ。",
    en: "Time slows down beside a Shih Tzu. They’ll wait as long as it takes for the rest of the story.",
  },
  dachshund: {
    ja: "ソファの下のボール、今度は反対側から。あきらめる前にもう一手を思いつくタイプ。",
    en: "Ball stuck under the couch? A Dachshund always has one more angle to try.",
  },
};

type Props = {
  locale: Locale;
  typeId: string;
  image: string;
  card: string;
};

export function DogShareInvitation({ locale, typeId, image, card }: Props) {
  const breed = DOG_RESULT_TYPE_IDS.find((id) => id === typeId);
  const ja = locale === "ja";

  return (
    <section className="mx-auto max-w-md">
      {breed && (
        <p className="text-pretty text-base leading-relaxed text-slate-700">{TRAITS[breed][locale]}</p>
      )}
      <div className="mt-6 rounded-3xl bg-pink-50/60 px-5 py-5 ring-1 ring-pink-100">
        <h2 className="text-xl font-extrabold text-slate-800">
          {ja ? "あなたなら、何犬？" : "What dog would you be?"}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          {ja ? "全8問。自分にいちばん近い答えを選んでね。" : "8 questions. Choose the answer that sounds most like you."}
        </p>
        <Link
          href={`/${locale}/dog`}
          className="mt-4 block rounded-full bg-[#C52B61] px-6 py-3.5 font-bold text-white shadow-sm transition hover:bg-[#AE2153] active:scale-[0.99]"
        >
          {ja ? "自分もやってみる" : "Find my dog type"}
        </Link>
      </div>
      <a
        href={image}
        download={`papipu-dog-${locale}-${card}.jpg`}
        className="mt-2 inline-block px-4 py-3 text-sm font-semibold text-slate-600 underline underline-offset-4"
      >
        {ja ? "このカードを保存" : "Save this card"}
      </a>
    </section>
  );
}

