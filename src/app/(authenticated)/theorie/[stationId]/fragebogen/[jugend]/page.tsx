import { shuffleArray } from '@/utils/shuffle.utils';
import QuestionnaireJugend from '@/app/(authenticated)/theorie/[stationId]/fragebogen/[jugend]/QuestionnaireJugend.component';
import { cookies } from 'next/headers';
import { Altersklasse } from '@/utils/enums';

export default async function JugendFragebogenPage({ params }){
  const { stationId, jugend } = await params
  const cookieStore = await cookies()

  const stationData = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/stationen/${stationId}`, {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
    },
  }).then(res => res.json())

  const gruppen = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/gruppen`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      Authorization: `Bearer ${cookieStore.get('app-token')?.value}`,
      //Authorization: `Bearer ${Cookies.get('session-token')}`,
    }
  }).then(response => response.json())

  const questions = jugend === Altersklasse.JUGEND1
    ? stationData.jugend1Fragenkatalog.questions
    : stationData.jugend2Fragenkatalog.questions
  const questionsSh = [...questions].map((question) => {
    const answers = [...question.answers]
    shuffleArray(answers)
    return {
      ...question,
      answers: answers,
    }
  })

  shuffleArray(questionsSh)

  console.log(questionsSh)

  const filteredGruppen = gruppen.filter((gruppe) => gruppe.altersklasse === jugend)


  return (
    <div>
      <QuestionnaireJugend questions={questionsSh} stationId={stationId} gruppen={filteredGruppen} />
    </div>
  )
}