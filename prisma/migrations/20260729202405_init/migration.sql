-- CreateTable
CREATE TABLE "Secao" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT
);

-- CreateTable
CREATE TABLE "Objetivo" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT,
    "atividades" JSONB,
    "secaoId" TEXT NOT NULL,
    "concluido" BOOLEAN NOT NULL DEFAULT false,
    "disciplina" TEXT,
    CONSTRAINT "Objetivo_secaoId_fkey" FOREIGN KEY ("secaoId") REFERENCES "Secao" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Competencia" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "nome" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "concluido" BOOLEAN NOT NULL DEFAULT false,
    "secaoId" TEXT NOT NULL,
    CONSTRAINT "Competencia_secaoId_fkey" FOREIGN KEY ("secaoId") REFERENCES "Secao" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "ProjetoPasso" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ordem" INTEGER NOT NULL,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT NOT NULL,
    "concluido" BOOLEAN NOT NULL DEFAULT false,
    "secaoId" TEXT NOT NULL,
    CONSTRAINT "ProjetoPasso_secaoId_fkey" FOREIGN KEY ("secaoId") REFERENCES "Secao" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Fruto" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "titulo" TEXT NOT NULL,
    "descricao" TEXT,
    "categoria" TEXT NOT NULL,
    "origem" TEXT NOT NULL,
    "ficheiro" TEXT,
    "thumbnail" TEXT,
    "criadoEm" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
