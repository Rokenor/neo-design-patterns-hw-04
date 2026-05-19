export class DocumentBuilder {
  private header: string = "";
  private body: string = "";
  private footer: string = "";

  public addHeader(text: string): this {
    this.header = `=== ${text} ===`;
    return this;
  }

  public addBody(text: string): this {
    this.body = text;
    return this;
  }

  public addFooter(text: string): this {
    this.footer = text;
    return this;
  }

  public build(): string {
    return [this.header, this.body, this.footer]
      .filter((part) => part.length > 0)
      .join("\n\n");
  }
}
