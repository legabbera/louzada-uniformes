// Conversor de valores numéricos em moeda Real (BRL) para extenso em Português do Brasil

const UNIDADES = ['', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove'];
const DEZ_A_DEZENOVE = [
  'dez', 'onze', 'doze', 'treze', 'quatorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'
];
const DEZENAS = [
  '', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'
];
const CENTENAS = [
  '', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'
];

function converterCentena(n: number): string {
  if (n === 0) return '';
  if (n === 100) return 'cem';

  const c = Math.floor(n / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;
  const partes: string[] = [];

  if (c > 0) partes.push(CENTENAS[c]);

  if (d === 1) {
    partes.push(DEZ_A_DEZENOVE[u]);
  } else {
    if (d > 1) partes.push(DEZENAS[d]);
    if (u > 0) partes.push(UNIDADES[u]);
  }

  return partes.join(' e ');
}

export function valorPorExtenso(valor: number): string {
  if (valor === 0) return 'zero reais';
  if (isNaN(valor)) return '';

  const valorFormatado = Math.abs(valor).toFixed(2);
  const [inteiroStr, centavosStr] = valorFormatado.split('.');
  const inteiro = parseInt(inteiroStr, 10);
  const centavos = parseInt(centavosStr, 10);

  const partes: string[] = [];

  const milhoes = Math.floor(inteiro / 1000000);
  const milhares = Math.floor((inteiro % 1000000) / 1000);
  const resto = inteiro % 1000;

  if (milhoes > 0) {
    const txtMilhoes = converterCentena(milhoes);
    partes.push(`${txtMilhoes} ${milhoes === 1 ? 'milhão' : 'milhões'}`);
  }

  if (milhares > 0) {
    const txtMilhares = converterCentena(milhares);
    partes.push(`${milhares === 1 && txtMilhares === 'um' ? 'mil' : txtMilhares + ' mil'}`);
  }

  if (resto > 0) {
    partes.push(converterCentena(resto));
  }

  let resultado = '';
  if (inteiro > 0) {
    resultado = partes.join(' e ') + (inteiro === 1 ? ' real' : ' reais');
  }

  if (centavos > 0) {
    const txtCentavos = converterCentena(centavos);
    const sulfixoCentavos = centavos === 1 ? ' centavo' : ' centavos';
    if (resultado) {
      resultado += ` e ${txtCentavos}${sulfixoCentavos}`;
    } else {
      resultado = `${txtCentavos}${sulfixoCentavos}`;
    }
  }

  // Capitalizar primeira letra
  return resultado.charAt(0).toUpperCase() + resultado.slice(1);
}
