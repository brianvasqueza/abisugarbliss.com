import ImageTile from "@/components/ui/ImageTile";

type TreatCardProps = {
  imageId: string;
  name: string;
  gridArea: string;
  delay: string;
};

export default function TreatCard({ imageId, name, gridArea, delay }: TreatCardProps) {
  return (
    <article
      className="treat-card animate-on-scroll"
      style={{
        gridArea,
        borderRadius: 16,
        overflow: "hidden",
        position: "relative",
        transitionDelay: delay,
        minHeight: 0,
      }}
    >
      <ImageTile id={imageId} label={name} style={{ position: "absolute", inset: 0 }} />
      <div
        className="treat-shade"
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          background: "linear-gradient(to top, rgba(43,26,26,.78) 0%, rgba(43,26,26,.05) 55%, transparent 100%)",
          transition: "background .4s ease",
        }}
      ></div>
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 14,
          right: 14,
          zIndex: 3,
          fontSize: 9.5,
          letterSpacing: ".12em",
          textTransform: "uppercase",
          color: "#fff",
          background: "rgba(201,150,106,.92)",
          padding: "5px 11px",
          borderRadius: 30,
          fontWeight: 500,
        }}
      >
        ✦ Custom Designs
      </span>
      <div style={{ position: "absolute", left: 20, bottom: 18, zIndex: 3 }}>
        <h3
          className="font-serif"
          style={{ margin: 0, color: "#fff", fontSize: 22, lineHeight: 1.15, textShadow: "0 2px 12px rgba(0,0,0,.35)" }}
        >
          {name}
        </h3>
      </div>
    </article>
  );
}
