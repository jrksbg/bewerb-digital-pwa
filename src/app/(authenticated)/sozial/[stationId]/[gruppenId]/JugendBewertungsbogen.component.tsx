'use client'


import Image from 'next/image';
import LJC25Logo from '@/static_content/images/ljc2025_logo.png';
import { Field, Form, Formik } from 'formik';
import { XCircleIcon } from '@heroicons/react/24/outline';
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';

export default function JugendBewertungsbogen({ station, gruppe }) {
  const router = useRouter()
  const sozialstation = station.sozialstation

  return (
    <Formik
      initialValues={{
        begriffe: sozialstation.jugendBegriffe.map((begriff) => ({
          id: begriff.id,
          erkannt: false,
          grundsatzErkannt: false,
        }))
      }}
      initialStatus={{
        errors: [],
      }}
      onSubmit={async (values, { setSubmitting, setStatus }) => {
        setSubmitting(true)
        const errors: string[] = []

        setStatus({errors})

        //TODO: Submit
        const body = {
          begriffe: values.begriffe,
          gruppeId: gruppe.id,
          stationId: station.id,
        }

        const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/submitSozial`, {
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
          router.replace(`/sozial/${station.id}/${gruppe.id}/erfolgreich`)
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
          setSubmitting,
          setStatus,
          /* and other goodies */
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
                alt="Landesjugendcamp 2025 Logo"/>
            </li>

            {
              sozialstation.jugendBegriffe.map((begriff, index) => (
                <li key={begriff.id} className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow-sm">
                  <div className="px-4 py-5 sm:px-6 font-bold">
                    Begriff {index + 1} - { begriff.begriff }
                  </div>
                  <div className="px-4 py-5 sm:p-6">
                    <div className="grid grid-cols-1">
                      <div className="flex gap-3 py-3">
                        <div className="flex h-6 shrink-0 items-center">
                          <div className="group grid size-6 grid-cols-1">
                            <Field
                              type="checkbox"
                              id={`begriff${begriff.id}`}
                              name={`begriffe.${index}.erkannt`}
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
                          <label htmlFor={`runde${begriff.id}`} className="font-medium text-gray-900">
                            Begriff <span className="font-mono">{ begriff.begriff }</span> erkannt
                          </label>
                        </div>
                      </div>
                      {
                        begriff.grundsatz
                          ? (
                            <div className="flex gap-3 py-3">
                              <div className="flex h-6 shrink-0 items-center">
                                <div className="group grid size-6 grid-cols-1">
                                  <Field
                                    type="checkbox"
                                    disabled={!values.begriffe[index].erkannt}
                                    id={`runde${begriff.id}grundsatzErkannt`}
                                    name={`begriffe.${index}.grundsatzErkannt`}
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
                                <label htmlFor={`runde${begriff.id}grundsatzErkannt`} className="font-medium text-gray-900">
                                  Grundsatz erkannt
                                </label>
                              </div>
                            </div>
                          )
                          : null
                      }
                    </div>
                  </div>
                </li>
              ))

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
