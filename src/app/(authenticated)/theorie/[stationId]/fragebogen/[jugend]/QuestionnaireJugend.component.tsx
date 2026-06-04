'use client'

import { Field, Form, Formik } from 'formik';
import { useState } from 'react';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import {
  ChevronDownIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import Image from 'next/image';
import LJC25Logo from '@/static_content/images/ljc2025_logo.png';
import { useParams, useRouter } from 'next/navigation';
import Cookies from 'js-cookie';
import { Altersklasse } from '@/utils/enums';

export default function QuestionnaireJugend({ questions , stationId, gruppen }) {
  const [ open, setOpen ] = useState(false)
  const router = useRouter()
  const { jugend } = useParams()

  const submitData = async (data, setSubmitting) => {
    setSubmitting(true)
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/tablets/submitQuestions`, {
      method: 'POST',
      body: JSON.stringify({
        ...data,
        questionnaireType: jugend,
        stationId: stationId,
      }),
      headers: {
        'Content-Type': 'application/json',
        accept: 'application/json',
        Authorization: `Bearer ${Cookies.get('app-token')}`,
      },
    })

    if (response.status !== 200) {
      setSubmitting(false)
      throw new Error('Bewertung konnte nicht gespeichert werden')
    }

    router.replace(`/theorie/${stationId}/fragebogen/success`)
  }

  return (
    <Formik
        initialValues={{
          gruppe: 'UNDEFINED',
          startnummer: 'UNDEFINED',
          //pernr: '',
          questions: questions.map((question) => ({
            ...question,
            answers: question.answers.map((answer) => ({
              ...answer,
              selected: false,
            })),
          })),
        }}
        initialStatus={{
          errors: [],
        }}
        onSubmit={async (values, { setStatus, setSubmitting, setFieldValue }) => {
          if (values.startnummer === 'UNDEFINED') {
            setStatus({
              errors: [
                'Startnummer nicht angegeben'
              ]
            })
            return
          }

          if (values.gruppe === 'UNDEFINED') {
            setStatus({
              errors: [
                'Gruppe nicht angegeben'
              ]
            })
            return
          }

          //setFieldValue('pernr', `${0}${values.startnummer}`)

          /*if (values.pernr === '') {
            setStatus({
              errors: [
                'Personalnummer nicht angegeben'
              ]
            })
            return
          }*/

          setStatus({
            errors: []
          })

          const noUnanswered = values.questions.reduce((acc, question) => {
            const answered = question.answers.reduce((acc, answer) => answer.selected || acc, false)

            return answered ? acc : acc + 1
          }, 0)

          if (noUnanswered > 0) {
            setOpen(true)
            return
          }


          const body = {
            //pernr: values.pernr,
            pernr: +`${values.gruppe}${values.startnummer}`,
            answers: values.questions.map((question) => ({
              questionId: question.id,
              checkedAnswers: question.answers.filter((answer) => answer.selected).map((answer) => answer.id),
            }))
          }

          console.log(body)

          const response = await submitData(body, setSubmitting)
            .catch(err => {
              setStatus({
                errors: [
                  err.message,
                ],
              })
            })

          console.log(response)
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
        const noUnanswered = values.questions.reduce((acc, question) => {
          const answered = question.answers.reduce((acc, answer) => answer.selected || acc, false)

          return answered ? acc : acc + 1
        }, 0)

        return (
          <Form>
            <ul role="list" className="space-y-3">
              <li className="px-6 py-4 flex justify-between">
                <div>
                  <h1 className="text-xl font-bold">
                    {
                      jugend === Altersklasse.JUGEND1
                        ? 'Jugend 1 '
                        : 'Jugend 2 '
                    }
                    Fragebogen
                  </h1>
                </div>
                <Image
                  src={LJC25Logo}
                  width={80}
                  height={80}
                  alt="Landesjugendcamp 2025 Logo" />
              </li>

              <li className="overflow-hidden rounded-md bg-white px-6 py-4 shadow-sm">
                <label htmlFor="gruppe" className="block text-sm/6 font-medium text-gray-900">
                  Gruppe
                </label>
                <div className="mt-2 grid grid-cols-1 mb-3">
                  <Field
                    as="select"
                    id="gruppe"
                    name="gruppe"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-black sm:text-sm/6"
                  >
                    <option value="UNDEFINED" disabled={true}>Gruppe wählen</option>
                    {
                      gruppen.map((gruppe: any) => (
                        <option value={gruppe.id} key={gruppe.id}>{gruppe.name}</option>
                      ))
                    }
                  </Field>
                  <ChevronDownIcon
                    aria-hidden="true"
                    className="pointer-events-none col-start-1 row-start-1 mr-2 size-5 self-center justify-self-end text-gray-500 sm:size-4"
                  />
                </div>

                <label htmlFor="startnummer" className="block text-sm/6 font-medium text-gray-900">
                  Startnummer
                </label>
                <div className="mt-2 grid grid-cols-1">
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


                {
                  /*
                  <label htmlFor="pernr" className="block text-sm/6 font-medium text-gray-900">
                  Personalnummer
                </label>
                <div className="mt-2 grid grid-cols-1">
                  <Field
                    id="pernr"
                    name="pernr"
                    className="col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-black sm:text-sm/6"
                  >
                  </Field>
                </div>
                   */
                }
              </li>

              {values.questions.map((question, i1) => (
                <li key={question.id} className="overflow-hidden rounded-md bg-white px-6 py-4 shadow-sm">
                  <div><b>{question.text}</b></div>
                  {
                    question.answers.map((answer, i2) => (
                      <div key={answer.id} className="flex gap-3 py-3">
                        <div className="flex h-6 shrink-0 items-center">
                          <div className="group grid size-6 grid-cols-1">
                            <Field
                              type="checkbox"
                              id={`answer${answer.id}`}
                              name={`questions.${i1}.answers.${i2}.selected`}
                              aria-describedby="datenschutz-description"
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
                          <label htmlFor={`answer${answer.id}`} className="font-medium text-gray-900">
                            { answer.text }
                          </label>
                        </div>
                      </div>
                    ))
                  }
                </li>
              ))}
              {
                noUnanswered > 0
                  ? (
                    <li className="overflow-hidden rounded-md bg-white px-6 py-4 shadow-sm flex gap-4 items-center">
                      <ExclamationCircleIcon className="stroke-orange-500 size-8" />
                      { noUnanswered } { noUnanswered === 1 ? 'Frage' : 'Fragen' } noch nicht beantwortet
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
                    className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-rk-red ring-inset hover:bg-rk-red hover:text-white"
                  >
                    Absenden
                  </button>
                </div>
              </li>
            </ul>
            <Dialog open={open} onClose={setOpen} className="relative z-10">
              <DialogBackdrop
                transition
                className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
              />

              <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                  <DialogPanel
                    transition
                    className="relative transform overflow-hidden rounded-lg bg-white px-4 pt-5 pb-4 text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg sm:p-6 data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                  >
                    <div className="sm:flex sm:items-start">
                      <div className="mx-auto flex size-12 shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:size-10">
                        <ExclamationTriangleIcon aria-hidden="true" className="size-6 text-red-600" />
                      </div>
                      <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left">
                        <DialogTitle as="h3" className="text-base font-semibold text-gray-900">
                          Unbeantwortete Fragen
                        </DialogTitle>
                        <div className="mt-2">
                          <p className="text-sm text-gray-500">
                            Es sind noch Fragen unbeantwortet. Bist du sicher, dass du abschließen möchtest?
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                      <button
                        type="button"
                        onClick={async () => {
                          setOpen(false)
                          const body = {
                            pernr: +`${values.gruppe}${values.startnummer}`,
                            answers: values.questions.map((question) => ({
                              questionId: question.id,
                              checkedAnswers: question.answers.filter((answer) => answer.selected).map((answer) => answer.id),
                            }))
                          }

                          await submitData(body, setSubmitting)
                            .catch(err => {
                              setStatus({
                                errors: [
                                  err.message,
                                ],
                              })
                            })
                        }}
                        className="inline-flex w-full justify-center rounded-md bg-red-600 px-3 py-2 text-sm font-semibold text-white shadow-xs hover:bg-red-500 sm:ml-3 sm:w-auto"
                      >
                        Ja
                      </button>
                      <button
                        type="button"
                        data-autofocus
                        onClick={() => setOpen(false)}
                        className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs ring-1 ring-gray-300 ring-inset hover:bg-gray-50 sm:mt-0 sm:w-auto"
                      >
                        Nein
                      </button>
                    </div>
                  </DialogPanel>
                </div>
              </div>
            </Dialog>

          </Form>
        )
      }}
    </Formik>
  )
}