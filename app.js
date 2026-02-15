import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

const argv = yargs(hideBin(process.argv))

// Configuramos los comandos de la aplicación
argv.command({
    command: 'crear',
    describe: 'Crea una nueva tarea',
    builder: {
        titulo: {
            describe: 'El título de la tarea',
            demandOption: true,
            type: 'string'
        }
    },
    handler: (args) => {
        try {
            // Lógica principal: imprimir mensaje de éxito
            console.log(`Tarea "${args.titulo}" creada exitosamente.`);
        } catch (error) {
            // Manejo de errores inesperados
            console.error('Ha ocurrido un error inesperado.');
        }
    }
})
.parse();

