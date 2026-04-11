-- CreateTable
CREATE TABLE "TemplateVariable" (
    "id" TEXT NOT NULL,
    "path" TEXT NOT NULL,
    "requiredKey" TEXT NOT NULL,

    CONSTRAINT "TemplateVariable_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "_TemplateToTemplateVariable" (
    "A" TEXT NOT NULL,
    "B" TEXT NOT NULL,

    CONSTRAINT "_TemplateToTemplateVariable_AB_pkey" PRIMARY KEY ("A","B")
);

-- CreateIndex
CREATE UNIQUE INDEX "TemplateVariable_path_key" ON "TemplateVariable"("path");

-- CreateIndex
CREATE INDEX "_TemplateToTemplateVariable_B_index" ON "_TemplateToTemplateVariable"("B");

-- AddForeignKey
ALTER TABLE "_TemplateToTemplateVariable" ADD CONSTRAINT "_TemplateToTemplateVariable_A_fkey" FOREIGN KEY ("A") REFERENCES "Template"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "_TemplateToTemplateVariable" ADD CONSTRAINT "_TemplateToTemplateVariable_B_fkey" FOREIGN KEY ("B") REFERENCES "TemplateVariable"("id") ON DELETE CASCADE ON UPDATE CASCADE;
