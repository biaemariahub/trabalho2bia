'use client';

import { useEffect, useState, type ChangeEvent } from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { useRouter } from 'next/navigation';
import { useHookFormMask } from 'use-mask-input';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'sonner';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

import { saveCurriculos, getSavedCurriculos } from '@/lib/storage';

import { HiArrowLeft } from 'react-icons/hi2';

const schema = yup.object({
  nome: yup
    .string()
    .required('Nome é obrigatório')
    .min(3, 'Use pelo menos 3 caracteres'),

  cargo: yup
    .string()
    .required('Cargo desejado é obrigatório')
    .min(3, 'Use pelo menos 3 caracteres'),

  email: yup
    .string()
    .required('E-mail é obrigatório')
    .email('E-mail inválido'),

  telefone: yup
    .string()
    .required('Telefone é obrigatório')
    .min(15, 'Telefone inválido'),

  cpf: yup
    .string()
    .required('CPF é obrigatório')
    .min(14, 'CPF inválido'),

  resumo: yup
    .string()
    .required('Resumo profissional é obrigatório')
    .min(30, 'Use ao menos 30 caracteres'),

  competencias: yup
    .string()
    .required('Habilidades são obrigatórias')
    .min(3, 'Adicione ao menos uma habilidade'),

  experiencias: yup
    .array()
    .of(
      yup.object({
        empresa: yup
          .string()
          .required('Empresa é obrigatória'),

        cargo: yup
          .string()
          .required('Cargo é obrigatório'),

        periodo: yup
          .string()
          .required('Período é obrigatório'),

        atividades: yup
          .string()
          .required('Atividades são obrigatórias')
          .min(10, 'Descreva melhor as atividades'),
      })
    )
    .required('Experiências são obrigatórias')
    .min(1, 'Adicione ao menos uma experiência'),

  formacoes: yup
    .array()
    .of(
      yup.object({
        instituicao: yup
          .string()
          .required('Instituição é obrigatória'),

        curso: yup
          .string()
          .required('Curso é obrigatório'),

        periodo: yup
          .string()
          .required('Período é obrigatório'),
      })
    )
    .required('Formações são obrigatórias')
    .min(1, 'Adicione ao menos uma formação'),
});

type FormData = yup.InferType<typeof schema>;

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Erro ao ler imagem'));
      }
    };

    reader.onerror = () => reject(new Error('Erro ao ler imagem'));

    reader.readAsDataURL(file);
  });
}

export default function NovoCurriculoPage() {
  const router = useRouter();

  const {
    register,
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(schema),

    defaultValues: {
      nome: '',
      cargo: '',
      email: '',
      telefone: '',
      cpf: '',
      resumo: '',
      competencias: '',

      experiencias: [
        {
          empresa: '',
          cargo: '',
          periodo: '',
          atividades: '',
        },
      ],

      formacoes: [
        {
          instituicao: '',
          curso: '',
          periodo: '',
        },
      ],
    },
  });

  const registerWithMask = useHookFormMask(register);

  const experienciaArray = useFieldArray({
    control,
    name: 'experiencias',
  });

  const formacaoArray = useFieldArray({
    control,
    name: 'formacoes',
  });

  const [photoPreview, setPhotoPreview] = useState(
    '/avatar-placeholder.svg'
  );

  const [photoFile, setPhotoFile] = useState<File | null>(null);

  const handlePhotoChange = (
    event: ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0] ?? null;

    if (!file) return;

    if (photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview);
    }

    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
  };

  useEffect(() => {
    return () => {
      if (photoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  useEffect(() => {
    getSavedCurriculos();
  }, []);

  const onSubmit = async (data: FormData) => {
    const curriculos = getSavedCurriculos();

    const foto = photoFile
      ? await readFileAsDataURL(photoFile)
      : '/avatar-placeholder.svg';

    const novo = {
      id: crypto.randomUUID(),
      nome: data.nome,
      cargo: data.cargo,
      email: data.email,
      telefone: data.telefone,
      cpf: data.cpf,
      resumo: data.resumo,

      competencias: data.competencias
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean),

      experiencias: data.experiencias ?? [],
      formacoes: data.formacoes ?? [],
      foto,
    };

    saveCurriculos([novo, ...curriculos]);

    toast.success('Currículo salvo com sucesso!');

    reset();

    setPhotoFile(null);
    setPhotoPreview('/avatar-placeholder.svg');

    router.push('/sistema/paginas/curriculos');
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex items-center justify-between gap-4 rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 via-purple-50 to-fuchsia-50 p-6 shadow-2xl shadow-violet-100">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-violet-600">
            Cadastro
          </p>

          <h1 className="mt-3 text-3xl font-semibold text-violet-950">
            Novo currículo
          </h1>

          <p className="mt-2 text-violet-700">
            Preencha os dados do candidato com validação interativa.
          </p>
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          className="border border-violet-200 bg-white text-violet-700 hover:bg-violet-100"
        >
          <HiArrowLeft className="mr-2 h-4 w-4" />
          Voltar
        </Button>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-10 rounded-3xl border border-violet-200 bg-white/90 p-8 shadow-2xl shadow-violet-100"
      >
        <section className="grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="rounded-3xl border border-violet-200 bg-gradient-to-br from-violet-50 to-fuchsia-50 p-5 text-center">
            <div className="mx-auto mb-4 h-32 w-32 overflow-hidden rounded-full border-4 border-violet-200 bg-white shadow-lg">
              <img
                src={photoPreview}
                alt="Pré-visualização"
                className="h-full w-full object-cover"
              />
            </div>

            <label className="inline-flex w-full cursor-pointer flex-col items-center rounded-2xl border border-dashed border-violet-300 bg-white px-4 py-3 text-sm text-violet-700 transition hover:border-fuchsia-400 hover:bg-violet-50">
              <span>Upload fake de imagem</span>

              <span className="mt-2 text-xs text-violet-500">
                Escolha uma foto para pré-visualizar.
              </span>

              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={handlePhotoChange}
              />
            </label>

            <p className="mt-3 text-xs text-violet-500">
              A imagem ficará em preview e será salva no perfil.
            </p>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <Label htmlFor="nome">Nome</Label>

              <Input
                id="nome"
                placeholder="Digite o nome"
                {...register('nome')}
                className="border-violet-200 focus-visible:ring-violet-500"
              />

              {errors.nome && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.nome.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="cargo">Cargo desejado</Label>

              <Input
                id="cargo"
                placeholder="Ex: Desenvolvedor Front-end"
                {...register('cargo')}
                className="border-violet-200 focus-visible:ring-violet-500"
              />

              {errors.cargo && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.cargo.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="email">E-mail</Label>

              <Input
                id="email"
                type="email"
                placeholder="email@exemplo.com"
                {...register('email')}
                className="border-violet-200 focus-visible:ring-violet-500"
              />

              {errors.email && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="telefone">Telefone</Label>

              <Input
                id="telefone"
                placeholder="(11) 99999-9999"
                className="border-violet-200 focus-visible:ring-violet-500"
                {...registerWithMask(
                  'telefone',
                  ['(99) 99999-9999']
                )}
              />

              {errors.telefone && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.telefone.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="cpf">CPF</Label>

              <Input
                id="cpf"
                placeholder="000.000.000-00"
                className="border-violet-200 focus-visible:ring-violet-500"
                {...registerWithMask(
                  'cpf',
                  ['999.999.999-99']
                )}
              />

              {errors.cpf && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.cpf.message}
                </p>
              )}
            </div>

            <div className="lg:col-span-2">
              <Label htmlFor="competencias">
                Habilidades
              </Label>

              <Input
                id="competencias"
                placeholder="React, Next.js, TypeScript..."
                {...register('competencias')}
                className="border-violet-200 focus-visible:ring-violet-500"
              />

              {errors.competencias && (
                <p className="mt-2 text-sm text-red-500">
                  {errors.competencias.message}
                </p>
              )}
            </div>
          </div>
        </section>

        <div>
          <Label htmlFor="resumo">
            Resumo profissional
          </Label>

          <Textarea
            id="resumo"
            placeholder="Descreva a experiência do candidato..."
            {...register('resumo')}
            className="min-h-[140px] border-violet-200 focus-visible:ring-violet-500"
          />

          {errors.resumo && (
            <p className="mt-2 text-sm text-red-500">
              {errors.resumo.message}
            </p>
          )}
        </div>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-violet-950">
                Experiências
              </h2>

              <p className="text-sm text-violet-600">
                Adicione experiências profissionais.
              </p>
            </div>

            <Button
              type="button"
              onClick={() =>
                experienciaArray.append({
                  empresa: '',
                  cargo: '',
                  periodo: '',
                  atividades: '',
                })
              }
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
            >
              Adicionar
            </Button>
          </div>

          {experienciaArray.fields.map((field, index) => (
            <Card
              key={field.id}
              className="space-y-4 rounded-3xl border border-violet-200 p-6"
            >
              <div className="grid gap-4 lg:grid-cols-2">
                <Input
                  placeholder="Empresa"
                  {...register(
                    `experiencias.${index}.empresa`
                  )}
                />

                <Input
                  placeholder="Cargo"
                  {...register(
                    `experiencias.${index}.cargo`
                  )}
                />

                <Input
                  placeholder="Período"
                  {...register(
                    `experiencias.${index}.periodo`
                  )}
                />

                <Textarea
                  placeholder="Atividades"
                  {...register(
                    `experiencias.${index}.atividades`
                  )}
                />
              </div>
            </Card>
          ))}
        </section>

        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-semibold text-violet-950">
                Formação acadêmica
              </h2>

              <p className="text-sm text-violet-600">
                Adicione formações acadêmicas.
              </p>
            </div>

            <Button
              type="button"
              onClick={() =>
                formacaoArray.append({
                  instituicao: '',
                  curso: '',
                  periodo: '',
                })
              }
              className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
            >
              Adicionar
            </Button>
          </div>

          {formacaoArray.fields.map((field, index) => (
            <Card
              key={field.id}
              className="space-y-4 rounded-3xl border border-violet-200 p-6"
            >
              <div className="grid gap-4 lg:grid-cols-3">
                <Input
                  placeholder="Instituição"
                  {...register(
                    `formacoes.${index}.instituicao`
                  )}
                />

                <Input
                  placeholder="Curso"
                  {...register(
                    `formacoes.${index}.curso`
                  )}
                />

                <Input
                  placeholder="Período"
                  {...register(
                    `formacoes.${index}.periodo`
                  )}
                />
              </div>
            </Card>
          ))}
        </section>

        <div className="flex gap-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white"
          >
            {isSubmitting
              ? 'Salvando...'
              : 'Salvar currículo'}
          </Button>

          <Button
            type="button"
            variant="secondary"
            onClick={() => reset()}
            className="border border-violet-200 bg-white text-violet-700 hover:bg-violet-100"
          >
            Limpar
          </Button>
        </div>
      </form>
    </div>
  );
}