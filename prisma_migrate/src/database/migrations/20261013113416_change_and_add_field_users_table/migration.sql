/*
  Warnings:

  - You are about to drop the column `name` on the `users` table. All the data in the column will be lost.
  - Added the required column `fullName` to the `users` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `users` RENAME COLUMN `name` to `fullName`;

ALTER TABLE `users` MODIFY COLUMN `fullName` VARCHAR(50) NOT NULL;

ALTER TABLE `users` ADD COLUMN `address` VARCHAR(150) NULL;
