USE master;
GO
ALTER DATABASE ChecTezDB SET SINGLE_USER WITH ROLLBACK IMMEDIATE;
DROP DATABASE IF EXISTS ChecTezDB;
GO

CREATE DATABASE ChecTezDB;
GO
USE ChecTezDB;
GO

CREATE TABLE Usuarios (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Correo VARCHAR(150) NOT NULL UNIQUE,
    Password VARCHAR(150) NOT NULL,
    Rol VARCHAR(20) NOT NULL CHECK (Rol IN ('pasajero', 'chofer', 'admin'))
);

CREATE TABLE Rutas (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    Nombre VARCHAR(100) NOT NULL,
    Origen VARCHAR(100) NOT NULL,
    Destino VARCHAR(100) NOT NULL,
    Tarifa DECIMAL(6,2) NOT NULL,
    Color VARCHAR(20) NOT NULL,
    Activa BIT NOT NULL DEFAULT 1
);

CREATE TABLE Unidades (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    NumeroEconomico VARCHAR(30) NOT NULL UNIQUE,
    Placas VARCHAR(20) NOT NULL,
    RutaId INT NOT NULL,
    ChoferId INT NOT NULL,
    EnServicio BIT NOT NULL DEFAULT 1,
    CONSTRAINT FK_Unidades_Rutas FOREIGN KEY (RutaId) REFERENCES Rutas(Id),
    CONSTRAINT FK_Unidades_Usuarios FOREIGN KEY (ChoferId) REFERENCES Usuarios(Id)
);

CREATE TABLE Ubicaciones (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    UnidadId INT NOT NULL,
    Latitud FLOAT NOT NULL,
    Longitud FLOAT NOT NULL,
    FechaHora DATETIME NOT NULL DEFAULT GETDATE(),
    CONSTRAINT FK_Ubicaciones_Unidades FOREIGN KEY (UnidadId) REFERENCES Unidades(Id)
);

CREATE TABLE Incidencias (
    Id INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
    UnidadId INT NOT NULL,
    UsuarioId INT NOT NULL,
    Tipo VARCHAR(30) NOT NULL CHECK (Tipo IN ('Retraso', 'Trafico', 'Desvio', 'Falla')),
    Descripcion VARCHAR(300) NOT NULL,
    FechaHora DATETIME NOT NULL DEFAULT GETDATE(),
    Estado VARCHAR(20) NOT NULL DEFAULT 'Activa',
    CONSTRAINT FK_Incidencias_Unidades FOREIGN KEY (UnidadId) REFERENCES Unidades(Id),
    CONSTRAINT FK_Incidencias_Usuarios FOREIGN KEY (UsuarioId) REFERENCES Usuarios(Id)
);
GO

INSERT INTO Usuarios (Nombre, Correo, Password, Rol) VALUES
('Administrador ChecTez', 'admin@chectez.mx', '123456', 'admin'),
('Carlos Hernandez (Chofer)', 'chofer1@chectez.mx', '123456', 'chofer'),
('Miguel Angel Lopez (Chofer)', 'chofer2@chectez.mx', '123456', 'chofer'),
('Pasajero Teziutlan', 'pasajero@chectez.mx', '123456', 'pasajero');

INSERT INTO Rutas (Nombre, Origen, Destino, Tarifa, Color, Activa) VALUES
('Ruta 1 - Tecnologico', 'Centro Teziutlan', 'ITST / Fresnillo', 8.50, '#2563eb', 1),
('Ruta 2 - Hospital General', 'Centro Teziutlan', 'Chignaulingo / Hospital', 8.50, '#16a34a', 1),
('Ruta 3 - San Sebastian', 'Centro Teziutlan', 'Xoloco / San Sebastian', 8.50, '#dc2626', 1),
('Ruta 4 - Circuito El Carmen', 'Ahuateno', 'Barrio El Carmen', 8.50, '#9333ea', 1);

INSERT INTO Unidades (NumeroEconomico, Placas, RutaId, ChoferId, EnServicio) VALUES
('Combi 01', 'TZ-101-A', 1, 2, 1),
('Combi 02', 'TZ-102-B', 2, 3, 1),
('Combi 03', 'TZ-103-C', 3, 2, 1),
('Combi 04', 'TZ-104-D', 4, 3, 0);

INSERT INTO Ubicaciones (UnidadId, Latitud, Longitud) VALUES
(1, 19.8173, -97.3595),
(2, 19.8210, -97.3540),
(3, 19.8125, -97.3630);

INSERT INTO Incidencias (UnidadId, UsuarioId, Tipo, Descripcion, Estado) VALUES
(1, 4, 'Trafico', 'Embotellamiento frente al mercado Victoria', 'Activa'),
(2, 2, 'Retraso', 'Lluvia ligera en tramo Chignaulingo, 5 min de demora', 'Activa');
GO