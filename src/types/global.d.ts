declare module "*.template" {
  const content: (props?: Record<string, any>) => string;
  export default content;
}
