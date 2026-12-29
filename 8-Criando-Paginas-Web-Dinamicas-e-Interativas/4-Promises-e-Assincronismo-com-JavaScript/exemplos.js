// Exemplos — Promises e async/await
// Execute com: node exemplos.js

function sortearNumero(delayMs = 200) {
  return new Promise((resolve, reject) => {
    if (delayMs < 0) {
      reject(new Error('Delay não pode ser negativo'));
      return;
    }
    setTimeout(() => {
      resolve(Math.floor(Math.random() * 100));
    }, delayMs);
  });
}

// 1. Encadeamento com .then / .catch / .finally
sortearNumero(150)
  .then((n) => console.log('1) Promise (.then):', n))
  .catch((err) => console.error('Erro:', err.message))
  .finally(() => console.log('   Finalizou .then()'));

// 2. async / await com try / catch / finally
async function executar() {
  try {
    const [a, b] = await Promise.all([sortearNumero(100), sortearNumero(100)]);
    console.log(`2) async/await + Promise.all: [${a}, ${b}]`);
  } catch (err) {
    console.error('Erro:', err.message);
  } finally {
    console.log('   Finalizou async/await');
  }
}

executar();
