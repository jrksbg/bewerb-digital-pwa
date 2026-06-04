import { shuffleArray } from '@/utils/shuffle.utils';
import QuestionnaireHelfi from '@/app/(authenticated)/theorie/[stationId]/fragebogen/QuestionnaireHelfi.component';
import { cookies } from 'next/headers';
import { Altersklasse } from '@/utils/enums';

export default async function HelfiFragebogenPage({ params }){
  const { stationId } = await params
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

  const questions = stationData.helfiFragenkatalog.questions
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

  const filteredGruppen = gruppen.filter((gruppe) => gruppe.altersklasse === Altersklasse.HELFI)

  return (
    <div>
      <QuestionnaireHelfi questions={questionsSh} gruppen={filteredGruppen} stationId={stationId} />
    </div>
  )
}