
import { Task, Achievement, Article } from './types';
import { Award, Calendar, Heart, HeartPulse, Shield, Star, Zap } from 'lucide-react';

export const DAILY_TASKS_SETS: Task[][] = [
  // Day 1
  [
    { id: 'd1t1', text: 'Beba um copo de água sempre que sentir vontade de fumar.' },
    { id: 'd1t2', text: 'Faça uma caminhada de 5 minutos.' },
    { id: 'd1t3', text: 'Identifique e evite um gatilho de fumo hoje.' },
    { id: 'd1t4', text: 'Faça o exercício de respiração 4-4-8 duas vezes.' },
    { id: 'd1t5', text: 'Anote em um papel por que você decidiu parar.' },
    { id: 'd1t6', text: 'Coma uma fruta ou vegetal crocante.' },
  ],
  // Day 2
  [
    { id: 'd2t1', text: 'Livre-se de todos os isqueiros e cinzeiros.' },
    { id: 'd2t2', text: 'Ligue para um amigo ou familiar para conversar.' },
    { id: 'd2t3', text: 'Experimente um novo tipo de chá ou bebida sem cafeína.' },
    { id: 'd2t4', text: 'Escove os dentes após cada refeição.' },
    { id: 'd2t5', text: 'Ouça sua música favorita para relaxar.' },
    { id: 'd2t6', text: 'Faça um alongamento de 10 minutos.' },
  ],
  // Day 3
  [
    { id: 'd3t1', text: 'Planeje uma recompensa para o final da primeira semana.' },
    { id: 'd3t2', text: 'Limpe um ambiente onde você costumava fumar (carro, quarto).'},
    { id: 'd3t3', text: 'Passe 15 minutos em um hobby que você gosta.' },
    { id: 'd3t4', text: 'Evite bebidas alcoólicas hoje.' },
    { id: 'd3t5', text: 'Tome um banho relaxante.' },
    { id: 'd3t6', text: 'Leia um capítulo de um livro.' },
  ],
];

export const ACHIEVEMENTS: Achievement[] = [
  { id: '1day', title: '24 Horas!', description: 'Você sobreviveu ao primeiro dia. A jornada começou!', threshold: 1, icon: Star },
  { id: '3days', title: '72 Horas!', description: 'A nicotina está fora do seu corpo. Você venceu a abstinência física!', threshold: 3, icon: Shield },
  { id: '1week', title: 'Primeira Semana', description: 'Uma semana inteira sem fumar! Você tem 9x mais chances de parar para sempre.', threshold: 7, icon: Award },
  { id: '2weeks', title: 'Duas Semanas', description: 'Sua circulação e função pulmonar melhoraram.', threshold: 14, icon: HeartPulse },
  { id: '1month', title: 'Um Mês', description: 'Você é oficialmente um não-fumante. Parabéns!', threshold: 30, icon: Calendar },
  { id: '3months', title: 'Três Meses', description: 'O risco de ataque cardíaco começa a diminuir.', threshold: 90, icon: Heart },
  { id: '1year', title: 'Um Ano!', description: 'Seu risco de doença cardíaca coronária é metade do de um fumante.', threshold: 365, icon: Zap },
];

export const CRAVING_EXERCISES = [
  { title: 'Beba Água Gelada', description: 'Beba um copo de água lentamente, focando na sensação.' },
  { title: 'Respiração Profunda', description: 'Faça o exercício de respiração 4-4-8 por 2 minutos.' },
  { title: 'Movimente-se', description: 'Levante-se, caminhe, faça polichinelos por 1 minuto.' },
  { title: 'Técnica dos 5 Sentidos', description: 'Identifique 5 coisas que você pode ver, 4 que pode tocar, 3 que pode ouvir, 2 que pode cheirar e 1 que pode provar.' },
  { title: 'Mude de Ambiente', description: 'Vá para outro cômodo ou saia para tomar um ar fresco.' },
  { title: 'Masque Algo', description: 'Masque um chiclete sem açúcar ou coma uma cenoura.' },
];

export const ARTICLES: Article[] = [
    {
        title: "Benefícios Imediatos ao Parar de Fumar",
        content: "<b>20 Minutos:</b> A sua pressão arterial e pulsação voltam ao normal.<br/><b>8 Horas:</b> Os níveis de nicotina e monóxido de carbono no sangue reduzem pela metade. O nível de oxigênio volta ao normal.<br/><b>24 Horas:</b> O monóxido de carbono é eliminado do corpo. Seus pulmões começam a limpar o muco e outros detritos do fumo."
    },
    {
        title: "Benefícios a Médio Prazo",
        content: "<b>48 Horas:</b> Não há mais nicotina no seu corpo. Sua capacidade de sentir cheiro e sabor melhora.<br/><b>72 Horas:</b> A respiração se torna mais fácil. Os brônquios relaxam e os níveis de energia aumentam.<br/><b>2 a 12 Semanas:</b> A circulação melhora, tornando caminhadas e exercícios mais fáceis."
    },
    {
        title: "Benefícios a Longo Prazo",
        content: "<b>3 a 9 Meses:</b> A tosse, o chiado e os problemas respiratórios melhoram, à medida que a função pulmonar aumenta em até 10%.<br/><b>1 Ano:</b> O risco de doença cardíaca coronária é cerca de metade do de um fumante.<br/><b>10 Anos:</b> O risco de câncer de pulmão cai para cerca de metade do de um fumante.<br/><b>15 Anos:</b> O risco de ataque cardíaco é o mesmo de alguém que nunca fumou."
    },
    {
        title: "Dicas para Evitar Recaídas",
        content: "<b>1. Conheça seus gatilhos:</b> Identifique situações que te dão vontade de fumar e planeje como lidar com elas.<br/><b>2. Lembre-se do porquê parou:</b> Mantenha sua lista de motivos sempre por perto.<br/><b>3. Não tenha 'só um':</b> Um único cigarro pode levar a uma recaída completa. Seja firme.<br/><b>4. Celebre suas vitórias:</b> Recompense-se por atingir metas (1 dia, 1 semana, 1 mês).<br/><b>5. Peça ajuda:</b> Converse com amigos, familiares ou um profissional de saúde quando sentir dificuldade."
    },
];

export const DISCLAIMER = "Este aplicativo é uma ferramenta de apoio e não substitui o aconselhamento médico ou terapêutico profissional. Se você está lutando para parar de fumar, considere procurar ajuda de um profissional de saúde.";
