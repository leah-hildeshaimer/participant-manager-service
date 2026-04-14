import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function joinGame(userId: number, gameId: number) {
  // 1. בדיקה אם המשחק קיים
  const game = await prisma.game.findUnique({
    where: { id: gameId },
  });

  if (!game) {
    throw new Error('Game not found');
  }

  // 2. בדיקה אם המשחק עדיין פתוח
  if (game.status !== 'WAITING') {
    throw new Error('Game already started');
  }

  // 3. בדיקה אם המשתמש כבר במשחק
  const existingParticipant = await prisma.gameParticipant.findUnique({
    where: {
      userId_gameId: {
        userId,
        gameId,
      },
    },
  });

  if (existingParticipant) {
    throw new Error('User already joined this game');
  }

  // 4. הוספה לטבלה
  await prisma.gameParticipant.create({
    data: {
      userId,
      gameId,
      role: 'PLAYER',
    },
  });

  return 'User joined game successfully';
}