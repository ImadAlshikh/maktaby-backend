import { Injectable } from '@nestjs/common';
import path from 'path';
import * as fs from 'fs';
import Handlebars from 'handlebars';

@Injectable()
export class TemplateService {
  compile(templateName: string, data: any) {
    // const filePath = path.join(
    //   __dirname,
    //   '..',
    //   'templates',
    //   `${templateName}.hbs`,
    // );

    // const source = fs.readFileSync(filePath);
    const source = `<h1>Welcome {{name}} from Maktaby</h1>
<p>thanks you for your trust</p>`;
    const template = Handlebars.compile(source);

    return template(data);
  }
}
