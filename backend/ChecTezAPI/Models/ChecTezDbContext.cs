using System;
using System.Collections.Generic;
using Microsoft.EntityFrameworkCore;

namespace ChecTezAPI.Models;

public partial class ChecTezDbContext : DbContext
{
    public ChecTezDbContext()
    {
    }

    public ChecTezDbContext(DbContextOptions<ChecTezDbContext> options)
        : base(options)
    {
    }

    public virtual DbSet<Incidencias> Incidencias { get; set; }

    public virtual DbSet<Rutas> Rutas { get; set; }

    public virtual DbSet<Ubicaciones> Ubicaciones { get; set; }

    public virtual DbSet<Unidades> Unidades { get; set; }

    public virtual DbSet<Usuarios> Usuarios { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        => optionsBuilder.UseSqlServer("name=SqlServerConnection");

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Incidencias>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Incidenc__3214EC0771753A09");

            entity.Property(e => e.Descripcion)
                .HasMaxLength(300)
                .IsUnicode(false);
            entity.Property(e => e.Estado)
                .HasMaxLength(20)
                .IsUnicode(false)
                .HasDefaultValue("Activa");
            entity.Property(e => e.FechaHora)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");
            entity.Property(e => e.Tipo)
                .HasMaxLength(30)
                .IsUnicode(false);

            entity.HasOne(d => d.Unidad).WithMany(p => p.Incidencias)
                .HasForeignKey(d => d.UnidadId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Incidencias_Unidades");

            entity.HasOne(d => d.Usuario).WithMany(p => p.Incidencias)
                .HasForeignKey(d => d.UsuarioId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Incidencias_Usuarios");
        });

        modelBuilder.Entity<Rutas>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Rutas__3214EC073BD72F27");

            entity.Property(e => e.Activa).HasDefaultValue(true);
            entity.Property(e => e.Color)
                .HasMaxLength(20)
                .IsUnicode(false);
            entity.Property(e => e.Destino)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Origen)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Tarifa).HasColumnType("decimal(6, 2)");
        });

        modelBuilder.Entity<Ubicaciones>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Ubicacio__3214EC07D2F5C035");

            entity.Property(e => e.FechaHora)
                .HasDefaultValueSql("(getdate())")
                .HasColumnType("datetime");

            entity.HasOne(d => d.Unidad).WithMany(p => p.Ubicaciones)
                .HasForeignKey(d => d.UnidadId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Ubicaciones_Unidades");
        });

        modelBuilder.Entity<Unidades>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Unidades__3214EC07FAB18A85");

            entity.HasIndex(e => e.NumeroEconomico, "UQ__Unidades__27F0A26B8B28245B").IsUnique();

            entity.Property(e => e.EnServicio).HasDefaultValue(true);
            entity.Property(e => e.NumeroEconomico)
                .HasMaxLength(30)
                .IsUnicode(false);
            entity.Property(e => e.Placas)
                .HasMaxLength(20)
                .IsUnicode(false);

            entity.HasOne(d => d.Chofer).WithMany(p => p.Unidades)
                .HasForeignKey(d => d.ChoferId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Unidades_Usuarios");

            entity.HasOne(d => d.Ruta).WithMany(p => p.Unidades)
                .HasForeignKey(d => d.RutaId)
                .OnDelete(DeleteBehavior.ClientSetNull)
                .HasConstraintName("FK_Unidades_Rutas");
        });

        modelBuilder.Entity<Usuarios>(entity =>
        {
            entity.HasKey(e => e.Id).HasName("PK__Usuarios__3214EC07E8CAC975");

            entity.HasIndex(e => e.Correo, "UQ__Usuarios__60695A193D8ECF1F").IsUnique();

            entity.Property(e => e.Correo)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.Nombre)
                .HasMaxLength(100)
                .IsUnicode(false);
            entity.Property(e => e.Password)
                .HasMaxLength(150)
                .IsUnicode(false);
            entity.Property(e => e.Rol)
                .HasMaxLength(20)
                .IsUnicode(false);
        });

        OnModelCreatingPartial(modelBuilder);
    }

    partial void OnModelCreatingPartial(ModelBuilder modelBuilder);
}
