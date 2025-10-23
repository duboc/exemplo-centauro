import type { Scene } from './types';

export const BRAZILIAN_TEAMS = [
    { value: 'flamengo', label: 'Flamengo' },
    { value: 'corinthians', label: 'Corinthians' },
    { value: 'sao_paulo', label: 'São Paulo' },
    { value: 'palmeiras', label: 'Palmeiras' },
    { value: 'santos', label: 'Santos' },
    { value: 'vasco', label: 'Vasco da Gama' },
    { value: 'gremio', label: 'Grêmio' },
    { value: 'internacional', label: 'Internacional' },
    { value: 'cruzeiro', label: 'Cruzeiro' },
    { value: 'atletico_mineiro', label: 'Atlético Mineiro' },
    { value: 'fluminense', label: 'Fluminense' },
    { value: 'botafogo', label: 'Botafogo' },
];

export const SCENES: Scene[] = [
    {
      id: '1',
      title: 'Rumo ao Gramado',
      description: 'A entrada triunfal',
      imagePrompt:
        "Create a dramatic, highly photorealistic image of the person from the photo as a professional soccer player. They are wearing the official jersey of ${teamName}, standing in the darkened stadium tunnel, looking out towards the bright lights of the pitch.",
    },
    {
      id: '2',
      title: 'GOL do ${teamName}!',
      description: 'Explosão de alegria',
      imagePrompt:
        "Create a vibrant, high-energy, photorealistic image of the person from the photo as a soccer player for ${teamName}. They are screaming with pure ecstasy after scoring a crucial goal, sliding on their knees on the grass while teammates in matching kits rush to embrace them.",
    },
    {
      id: '3',
      title: 'É Campeão!',
      description: 'Levantando a taça',
      imagePrompt:
        "Create an epic, photorealistic image of the person from the photo as the captain of ${teamName}. They are standing on a podium, lifting a massive, shining championship trophy high above their head in triumph. Golden confetti rains down around them, and fireworks explode in the background.",
    },
    {
      id: '4',
      title: 'Treino Pesado',
      description: 'Foco e preparação',
      imagePrompt:
        "Create a gritty, authentic, photorealistic image of the person from the photo training for ${teamName}. They are wearing a training kit, covered in a light sheen of sweat, intensely focused as they dribble a soccer ball on a sunny practice field. The background shows blurred coaches and teammates.",
  
    },
    {
      id: '5',
      title: 'Paixão na Arquibancada',
      description: 'O décimo segundo jogador',
      imagePrompt:
        "Create a passionate, photorealistic image of the person from the photo as a die-hard fan of ${teamName}. They are in the middle of a densely packed stadium crowd, wearing the team jersey and scarf, screaming a chant with absolute passion and wide eyes.",
    },
    {
      id: '6',
      title: 'A Voz do Craque',
      description: 'Entrevista pós-jogo',
      imagePrompt:
        "Create a candid, photorealistic image of the person from the photo as a ${teamName} player giving a post-match interview. They look exhausted but happy, sweat still on their face, wearing their game jersey while speaking into a reporter's microphone with media sponsorship logos behind them.",
    },
];
