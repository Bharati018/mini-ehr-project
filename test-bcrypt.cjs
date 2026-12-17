
const bcrypt = require('bcrypt');

async function testBcrypt() {

  const password = 'Priya@123';

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 12);

  console.log('Original Password:', password);
  console.log('Hashed Password:', hashedPassword);

  // Correct password check
  const correct = await bcrypt.compare(
    'Priya@123',
    hashedPassword,
  );

  console.log('Correct Password:', correct);

  // Wrong password check
  const wrong = await bcrypt.compare(
    'Priya@456',
    hashedPassword,
  );

  console.log('Wrong Password:', wrong);
}

testBcrypt();
