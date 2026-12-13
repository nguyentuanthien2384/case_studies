/*
  Warnings:

  - Made the column `address` on table `users` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
UPDATE `users` SET `address` = '';
ALTER TABLE `users` MODIFY `address` VARCHAR(150) NOT NULL;
