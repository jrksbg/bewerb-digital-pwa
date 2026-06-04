'use client'

import { Field, Form, Formik } from 'formik';
import CountdownWrapper from '@/app/(authenticated)/praxis/[stationId]/[gruppenId]/CountdownWrapper.component';
import { Altersklasse, PracticalRating } from '@/utils/enums';
import { ChevronDownIcon, XCircleIcon } from '@heroicons/react/24/outline';
import Image from 'next/image';
import LJC25Logo from '@/static_content/images/ljc2025_logo.png';
import { useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import CountdownWrapper8Min
  from '@/app/(authenticated)/praxis/[stationId]/[gruppenId]/CountdownWrapper8Min.component';

export default function Bewertungsbogen({ bewerter, gruppe, station }: { bewerter: any, gruppe: any, station: any }) {
  const router = useRouter()

  const passendeStation =
    gruppe.altersklasse === Altersklasse.HELFI
      ? station.helfiPraxisstation
      : gruppe.altersklasse === Altersklasse.JUGEND1
        ? station.jugend1Praxisstation
        : station.jugend2Praxisstation

  return (
    <Formik
      initialValues={{
        startnummer: 'UNDEFINED',
        gruppeId: gruppe.id,
        masterfrage: null,
        kriterium: bewerter.bewertungskriterien.map((krtierium) => ({
          id: krtierium.id,
          rating: null,
        })),
        einspruch: false,
      }}
      initialStatus={{
        errors: []
      }}
      onSubmit={async (values, { setSubmitting, setStatus }) => {
        setSubmitting(true)
        const errors: string[] = []

        if (bewerter.hauptbewerter && values.startnummer === 'UNDEFINED') {
          errors.push('Startnummer nicht ausgewählt')
        }

        if (bewerter.hauptbewerter && !values.masterfrage) {
          errors.push('Masterfrage nicht bewertet')
        }

        const missingRating = values.kriterium.reduce((acc, value) => {
          return value.rating ? acc : acc + 1
        }, 0)

        if (missingRating > 0) {
          errors.push(`${missingRating} Bewertung(en) fehlen`)
        }

        setStatus({errors})

        if (errors.length > 0) {
          setSubmitting(false)
          return
        }

        const vals = {
          ...values
        }

        if (!bewerter.hauptbewerter) {
          // @ts-ignore
          delete vals.einspruch
        }

        //TODO: Submit
        const body = {
          ...vals,
          bewerterId: bewerter.id,
          stationId: station.id,
          startnummer: +vals.startnummer,
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/submitPraxis`, {
          method: 'POST',
          body: JSON.stringify(body),
          headers: {
            'Content-Type': 'application/json',
            accept: 'application/json',
            Authorization: `Bearer ${Cookies.get('app-token')}`,
          }
        }).then(res => res.json())

        console.log(response)


        if (response.success) {
          router.replace(`/praxis/${station.id}/erfolgreich`)
        }

        if (response.statusCode === 500) {
          setStatus({errors: [
            'Übermittlung nicht erfolgreich'
            ]
          })
        }
      }}
      >
      {({
          values,
          errors,
          status,
          touched,
          handleChange,
          handleBlur,
          handleSubmit,
          isSubmitting,
        }) => {
        return (
          <Form>
            <ul role="list" className="space-y-3">
              <li className="px-6 py-4 flex justify-between">
                <div>
                  <h1 className="text-xl font-bold">Bewertungsbogen</h1>
                  <div className="text-sm text-gray-500">
                    <div>Station: {station.name}</div>
                    <div>Gruppe: {gruppe.name}</div>
                  </div>
                </div>
                <Image
                  src={LJC25Logo}
                  width={80}
                  height={80}
                  alt="Landesjugendcamp 2025 Logo" />
              </li>

              <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                <div className="px-4 py-5 sm:px-6 font-bold">
                  Startnummer
                </div>
                <div className="px-4 py-5 sm:p-6">
                  <div className="grid grid-cols-1">
                    <Field
                      as="select"
                      id="startnummer"
                      name="startnummer"
                      className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-black sm:text-sm/6"
                    >
                      <option value="UNDEFINED" disabled={true}>Startnummer wählen</option>
                      {
                        [...Array(6).keys()].map(i => i + 1).map((startnummer) => (
                          <option value={startnummer} key={startnummer}>{startnummer}</option>
                        ))
                      }
                    </Field>
                    <ChevronDownIcon
                      aria-hidden="true"
                      className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                    />
                  </div>
                </div>
              </li>

              <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                <div className="px-4 py-5 sm:px-6 font-bold">
                  Szenario
                </div>
                <div className="px-4 py-5 sm:p-6">
                  {passendeStation.szenarioBeschreibung}
                </div>
              </li>


              {
                bewerter.additionalNote
                  ? (
                    <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                      <div className="px-4 py-5 sm:px-6 font-bold">
                        Anmerkung (nicht vorlesen)
                      </div>
                      <div className="px-4 py-5 sm:p-6">
                        {bewerter.additionalNote}
                      </div>
                    </li>
                  )
                  : null
              }

              {
                bewerter.hauptbewerter
                  ? (
                    <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                      <div className="px-4 py-5 sm:px-6 font-bold">
                        Masterfrage
                      </div>
                      <div className="px-4 py-5 sm:p-6">
                        <div>
                          {passendeStation.masterfrage.frage}
                        </div>
                        <div className="text-green-500">{passendeStation.masterfrage.antwort1}</div>
                        <div>{passendeStation.masterfrage.antwort2}</div>
                        <div>{passendeStation.masterfrage.antwort3}</div>
                      </div>
                      <div className="px-4 py-4 sm:px-6 flex justify-between">
                        <div>Bewertung der Antwort</div>
                        <div>

                          <div className="space-x-8 flex">
                            <div className="flex items-center gap-x-3">
                              <Field
                                type="radio"
                                name="masterfrage"
                                value={PracticalRating.RED}
                                className="relative size-8 appearance-none rounded-full border border-gray-300 bg-red-600 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-red-600 checked:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden"
                                />
                            </div>
                            <div className="flex items-center gap-x-3">
                              <Field
                                type="radio"
                                name="masterfrage"
                                value={PracticalRating.GREEN}
                                className="relative size-8 appearance-none rounded-full border border-gray-300 bg-green-700 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-green-700 checked:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden"
                              />
                            </div>
                          </div>

                        </div>
                      </div>
                    </li>
                  )
                  : null
              }

              {
                bewerter.hauptbewerter
                  ? (
                    <>
                      <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                        <div className="px-4 py-5 sm:px-6 font-bold">
                          Bedenkzeit
                        </div>
                        <div className="px-4 py-5 sm:p-6">
                          <CountdownWrapper />
                        </div>
                      </li>
                      <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                        <div className="px-4 py-5 sm:px-6 font-bold">
                          Arbeitszeit
                        </div>
                        <div className="px-4 py-5 sm:p-6">
                          <CountdownWrapper8Min />
                        </div>
                      </li>
                    </>
                  )
                  : null
              }

              <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                <div className="px-4 py-5 sm:px-6 font-bold">
                  Bewertung
                </div>
                <div className="px-4 py-5 sm:p-6 divide-y divide-gray-200">
                  {
                    bewerter.bewertungskriterien.map((kriterium, index) => (
                      <div key={kriterium.id} className="flex justify-between py-4">
                        <div>{kriterium.text}</div>
                        <div>

                          <div className="space-x-8 flex">
                            <div className="flex items-center gap-x-3">
                              <Field
                                type="radio"
                                name={`kriterium.${index}.rating`}
                                value={PracticalRating.RED}
                                className="relative size-8 appearance-none rounded-full border border-gray-300 bg-red-600 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-red-600 checked:bg-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden"
                              />
                            </div>
                            <div className="flex items-center gap-x-3">
                              <Field
                                type="radio"
                                name={`kriterium.${index}.rating`}
                                value={PracticalRating.YELLOW}
                                className="relative size-8 appearance-none rounded-full border border-gray-300 bg-yellow-400 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-yellow-400 checked:bg-yellow-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-yellow-400 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden"
                              />
                            </div>
                            <div className="flex items-center gap-x-3">
                              <Field
                                type="radio"
                                name={`kriterium.${index}.rating`}
                                value={PracticalRating.GREEN}
                                className="relative size-8 appearance-none rounded-full border border-gray-300 bg-green-700 before:absolute before:inset-1 before:rounded-full before:bg-white not-checked:before:hidden checked:border-green-700 checked:bg-green-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-700 disabled:border-gray-300 disabled:bg-gray-100 disabled:before:bg-gray-400 forced-colors:appearance-auto forced-colors:before:hidden"
                              />
                            </div>
                          </div>

                        </div>
                      </div>
                    ))
                  }
                </div>
              </li>

              {
                bewerter.hauptbewerter
                  ? (
                    <li className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                      <div className="px-4 py-5 sm:px-6 font-bold">
                        Einspruch
                      </div>
                      <div className="px-4 py-5 sm:p-6">
                        <div className="flex gap-3 py-3">
                          <div className="flex h-6 shrink-0 items-center">
                            <div className="group grid size-6 grid-cols-1">
                              <Field
                                type="checkbox"
                                id={`einspruch`}
                                name={`einspruch`}
                                className="col-start-1 row-start-1 appearance-none rounded-sm border border-gray-300 bg-white checked:border-rk-red checked:bg-rk-red indeterminate:border-rk-red indeterminate:bg-rk-red focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rk-red disabled:border-gray-300 disabled:bg-gray-100 disabled:checked:bg-gray-100 forced-colors:appearance-auto"
                              />
                              <svg
                                fill="none"
                                viewBox="0 0 14 14"
                                className="pointer-events-none col-start-1 row-start-1 size-3.5 self-center justify-self-center stroke-white group-has-disabled:stroke-gray-950/25"
                              >
                                <path
                                  d="M3 8L6 11L11 3.5"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="opacity-0 group-has-checked:opacity-100"
                                />
                                <path
                                  d="M3 7H11"
                                  strokeWidth={2}
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  className="opacity-0 group-has-indeterminate:opacity-100"
                                />
                              </svg>
                            </div>
                          </div>
                          <div className="text-sm/6">
                            <label htmlFor={`einspruch`} className="font-medium text-gray-900">
                              Gruppe erhebt Einspruch
                            </label>
                          </div>
                        </div>
                      </div>
                    </li>
                  )
                  : null
              }


              <li className="overflow-hidden rounded-md bg-white px-6 py-4 shadow-sm">
                {
                  status.errors.length > 0
                    ? (
                      <div className="rounded-md bg-red-50 p-4 mb-4">
                        <div className="flex">
                          <div className="shrink-0">
                            <XCircleIcon aria-hidden="true" className="size-5 text-red-400" />
                          </div>
                          <div className="ml-3">
                            <h3 className="text-sm font-medium text-red-800">Bewertungsbogen kann nicht übermittelt werden</h3>
                            <div className="mt-2 text-sm text-red-700">
                              <ul role="list" className="list-disc space-y-1 pl-5">
                                {
                                  status.errors.map((error, index) => (
                                    <li key={index}>{error}</li>
                                  ))
                                }
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                    : null
                }
                <div className="text-right">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="rounded-md bg-rk-red px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-rk-red-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rk-red-700"
                  >
                    {
                      isSubmitting
                        ? 'Bitte warten'
                        : 'Abschließen'
                    }
                  </button>
                </div>
              </li>
            </ul>
          </Form>
        )
      }}
    </Formik>
  )
}
