import { encodeBase64 } from '@std/encoding/base64';
import type { RouterContext } from '@oak/oak';
import { WebApiController } from '../Shared/mod.ts';

export class ScanHackathonRegistrationFormController implements WebApiController {


    async handle(ctx: RouterContext<string>): Promise<void> {
        const form = await ctx.request.body.formData();
        const fileEntry = form.get('registrationFormImage');
        const maxFileSize = 5 * 1024 * 1024;

        if (!(fileEntry instanceof File)) {
            ctx.response.status = 400;
            ctx.response.body = {
                error: 'Image file is required (field name: registrationFormImage)',
            };
            return;
        }

        if (fileEntry.size > maxFileSize) {
            ctx.response.status = 400;
            ctx.response.body = { error: 'Image file exceeds 5MB limit' };
            return;
        }

        console.log(`Received file: ${fileEntry.name}, size: ${fileEntry.size} bytes`);

        const fileBuffer = await fileEntry.arrayBuffer();
        const base64Image = encodeBase64(fileBuffer);

        // This log statement is only here to remove the "unused variable" warning for base64Image.
        console.log(`Base64 image size: ${base64Image.length} characters`);


        // TRIGGER AN USE CASE HERE


        ctx.response.status = 200;
        ctx.response.body = {
            message: 'Hackathon registration form scanned successfully',
        };
    }
}
