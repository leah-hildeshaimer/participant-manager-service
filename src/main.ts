import { PrismaClient } from '@prisma/client';
import { joinGame } from './services/game.service';
const prisma = new PrismaClient();

async function main() {
  try {
    // 1. יצירת משתמש
    const user = await prisma.user.create({
      data: {
        // email: 'test@example.com',
        email: `test_${Date.now()}@example.com`
      },
    });

    // 2. יצירת משחק
    const game = await prisma.game.create({
      data: {
        status: 'WAITING',
      },
    });

    // 3. ניסיון להצטרף למשחק
    const result = await joinGame(user.id, game.id);

    console.log('Success:', result);
  } catch (error: any) {
    console.error('Error:', error.message);
  } finally {
    await prisma.$disconnect();
  }
}

main();