/*
  Warnings:

  - You are about to drop the column `description` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `popular` on the `Package` table. All the data in the column will be lost.
  - You are about to drop the column `price` on the `Package` table. All the data in the column will be lost.
  - Added the required column `bestFor` to the `Package` table without a default value. This is not possible if the table is not empty.
  - Added the required column `tagline` to the `Package` table without a default value. This is not possible if the table is not empty.

*/
-- RedefineTables
PRAGMA defer_foreign_keys=ON;
PRAGMA foreign_keys=OFF;
CREATE TABLE "new_Package" (
    "id" INTEGER NOT NULL PRIMARY KEY AUTOINCREMENT,
    "name" TEXT NOT NULL,
    "tagline" TEXT NOT NULL,
    "bestFor" TEXT NOT NULL,
    "features" JSONB NOT NULL,
    "highlight" BOOLEAN NOT NULL DEFAULT false,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
INSERT INTO "new_Package" ("createdAt", "features", "id", "name") SELECT "createdAt", "features", "id", "name" FROM "Package";
DROP TABLE "Package";
ALTER TABLE "new_Package" RENAME TO "Package";
PRAGMA foreign_keys=ON;
PRAGMA defer_foreign_keys=OFF;
