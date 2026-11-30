export class Cv {
  constructor(
    public id: number,
    public name: string,
    public firstname: string,
    public age: number,
    // l'API renvoie le cin sous forme de nombre, les fake cvs sous forme de chaîne
    public cin: string | number,
    public job: string,
    public path: string,
    public description: string = '',
    public quote: string = ''
  ) {}
}
